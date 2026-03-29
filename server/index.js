import 'dotenv/config'
import { createRequire } from 'module'
import express from 'express'
import cors from 'cors'
import Database from 'better-sqlite3'
import Anthropic from '@anthropic-ai/sdk'
import bcrypt from 'bcryptjs'
import rateLimit from 'express-rate-limit'
import { SEED_JOBS, VA_LAW_SYSTEM_PROMPT, DATA_REFRESH_PROMPT } from './constants.js'

// jsonwebtoken is CJS-only — use createRequire for ESM compatibility
const require = createRequire(import.meta.url)
const jwt = require('jsonwebtoken')

const app = express()
const PORT = process.env.PORT || 3001
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

const JWT_SECRET = process.env.JWT_SECRET || 'rvaworks-dev-secret-change-in-production'
const ADMIN_KEY  = process.env.ADMIN_KEY  || 'rvaworks-admin-dev'

const analyzeLimiter = rateLimit({ windowMs: 60 * 60 * 1000, max: 20, message: { error: 'Too many requests.' } })
const authLimiter    = rateLimit({ windowMs: 15 * 60 * 1000, max: 10, message: { error: 'Too many auth attempts.' } })

// ── Middleware ────────────────────────────────────────────────
app.use(cors({ origin: ['http://localhost:5173', 'https://f4j87ndd-5173.use.devtunnels.ms'] }))
app.use(express.json())

// ── Auth helpers ──────────────────────────────────────────────
function requireAuth(req, res, next) {
  const h = req.headers.authorization
  if (!h?.startsWith('Bearer ')) return res.status(401).json({ error: 'Authentication required.' })
  try { req.employer = jwt.verify(h.slice(7), JWT_SECRET); next() }
  catch { res.status(401).json({ error: 'Invalid or expired token. Please log in again.' }) }
}

function requireAdmin(req, res, next) {
  if (req.headers['x-admin-key'] !== ADMIN_KEY) return res.status(403).json({ error: 'Admin access required.' })
  next()
}

// ── Database setup ────────────────────────────────────────────
const db = new Database('./rvaworks.db')

db.exec(`
  CREATE TABLE IF NOT EXISTS employers (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    email         TEXT NOT NULL UNIQUE,
    org_name      TEXT NOT NULL,
    contact_name  TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    role          TEXT DEFAULT 'employer',
    created_at    TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS jobs (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    title        TEXT NOT NULL,
    employer     TEXT NOT NULL,
    location     TEXT NOT NULL,
    neighborhood TEXT,
    type         TEXT DEFAULT 'Part-time',
    age_min      INTEGER DEFAULT 16,
    hours        TEXT,
    pay          TEXT,
    transit      TEXT,
    description  TEXT,
    requirements TEXT,
    apply_url    TEXT,
    tags         TEXT,
    is_seed      INTEGER DEFAULT 0,
    data_status  TEXT DEFAULT 'curated',
    data_note    TEXT DEFAULT '',
    employer_id  INTEGER,
    source_url   TEXT DEFAULT '',
    last_checked TEXT,
    created_at   TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS refresh_log (
    id      INTEGER PRIMARY KEY AUTOINCREMENT,
    job_id  INTEGER,
    status  TEXT,
    changes TEXT,
    ran_at  TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS pledges (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    org_name     TEXT NOT NULL,
    contact_name TEXT NOT NULL,
    email        TEXT NOT NULL,
    phone        TEXT,
    commitment   TEXT NOT NULL,
    message      TEXT,
    created_at   TEXT DEFAULT (datetime('now'))
  );
`)

// Seed if empty
const count = db.prepare('SELECT COUNT(*) as n FROM jobs').get()
if (count.n === 0) {
  const insert = db.prepare(`
    INSERT INTO jobs (title, employer, location, neighborhood, type, age_min, hours, pay, transit,
                      description, requirements, apply_url, tags, is_seed, data_status, data_note, source_url)
    VALUES (@title, @employer, @location, @neighborhood, @type, @ageMin, @hours, @pay, @transit,
            @description, @requirements, @applyUrl, @tags, 1, @dataStatus, @dataNote, @sourceUrl)
  `)
  for (const job of SEED_JOBS) {
    // requirements and tags are already JSON strings in constants.js — do not re-stringify
    insert.run({ ...job })
  }
  console.log(`✓ Seeded ${SEED_JOBS.length} jobs`)
}

// ── Helper ────────────────────────────────────────────────────
function parseJob(row) {
  return {
    ...row,
    ageMin:     row.age_min,
    applyUrl:   row.apply_url,
    sourceUrl:  row.source_url || '',
    employerId: row.employer_id,
    dataStatus: row.data_status || 'curated',
    dataNote:   row.data_note || '',
    requirements: JSON.parse(row.requirements || '[]'),
    tags:         JSON.parse(row.tags || '[]'),
  }
}

// ── Auth routes ───────────────────────────────────────────────

// POST /auth/register
app.post('/auth/register', authLimiter, async (req, res) => {
  const { email, orgName, contactName, password } = req.body
  if (!email || !orgName || !contactName || !password) {
    return res.status(400).json({ error: 'All fields are required.' })
  }
  if (password.length < 8) {
    return res.status(400).json({ error: 'Password must be at least 8 characters.' })
  }
  try {
    const hash = await bcrypt.hash(password, 12)
    const result = db.prepare(
      'INSERT INTO employers (email, org_name, contact_name, password_hash) VALUES (?, ?, ?, ?)'
    ).run(email.toLowerCase().trim(), orgName.trim(), contactName.trim(), hash)

    const emp = db.prepare('SELECT * FROM employers WHERE id = ?').get(result.lastInsertRowid)
    const token = jwt.sign(
      { id: emp.id, email: emp.email, orgName: emp.org_name, role: emp.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    )
    res.status(201).json({
      token,
      employer: { id: emp.id, email: emp.email, orgName: emp.org_name, contactName: emp.contact_name, role: emp.role },
    })
  } catch (err) {
    if (err.message.includes('UNIQUE constraint failed')) {
      return res.status(409).json({ error: 'An account with this email already exists.' })
    }
    console.error('Register error:', err.message)
    res.status(500).json({ error: 'Registration failed.' })
  }
})

// POST /auth/login
app.post('/auth/login', authLimiter, async (req, res) => {
  const { email, password } = req.body
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' })
  }
  const emp = db.prepare('SELECT * FROM employers WHERE email = ?').get(email.toLowerCase().trim())
  if (!emp) return res.status(401).json({ error: 'Invalid email or password.' })

  const valid = await bcrypt.compare(password, emp.password_hash)
  if (!valid) return res.status(401).json({ error: 'Invalid email or password.' })

  const token = jwt.sign(
    { id: emp.id, email: emp.email, orgName: emp.org_name, role: emp.role },
    JWT_SECRET,
    { expiresIn: '7d' }
  )
  res.json({
    token,
    employer: { id: emp.id, email: emp.email, orgName: emp.org_name, contactName: emp.contact_name, role: emp.role },
  })
})

// GET /auth/me
app.get('/auth/me', requireAuth, (req, res) => {
  const emp = db.prepare(
    'SELECT id, email, org_name, contact_name, role, created_at FROM employers WHERE id = ?'
  ).get(req.employer.id)
  if (!emp) return res.status(404).json({ error: 'Account not found.' })
  res.json({ id: emp.id, email: emp.email, orgName: emp.org_name, contactName: emp.contact_name, role: emp.role })
})

// ── Job routes ────────────────────────────────────────────────

// GET /jobs
app.get('/jobs', (req, res) => {
  const { type, age } = req.query
  const rows = db.prepare('SELECT * FROM jobs ORDER BY is_seed ASC, created_at DESC').all()
  let jobs = rows.map(parseJob)
  if (type && type !== 'all') jobs = jobs.filter(j => j.type === type)
  if (age) jobs = jobs.filter(j => j.ageMin <= parseInt(age))
  res.json(jobs)
})

// GET /jobs/:id
app.get('/jobs/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM jobs WHERE id = ?').get(req.params.id)
  if (!row) return res.status(404).json({ error: 'Job not found' })
  res.json(parseJob(row))
})

// POST /jobs — requires auth
app.post('/jobs', requireAuth, (req, res) => {
  const { title, employer, location, neighborhood, type, ageMin, hours, pay, transit, description, requirements, applyUrl, tags } = req.body
  if (!title || !employer || !location) {
    return res.status(400).json({ error: 'title, employer, and location are required' })
  }

  const result = db.prepare(`
    INSERT INTO jobs (title, employer, location, neighborhood, type, age_min, hours, pay, transit,
                      description, requirements, apply_url, tags, employer_id)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    title, employer, location, neighborhood || '',
    type || 'Part-time', ageMin || 16, hours || '', pay || '',
    transit || '', description || '',
    JSON.stringify(requirements || []),
    applyUrl || '',
    JSON.stringify(tags || []),
    req.employer.id
  )

  const created = db.prepare('SELECT * FROM jobs WHERE id = ?').get(result.lastInsertRowid)
  res.status(201).json(parseJob(created))
})

// DELETE /jobs/:id
app.delete('/jobs/:id', (req, res) => {
  db.prepare('DELETE FROM jobs WHERE id = ? AND is_seed = 0').run(req.params.id)
  res.json({ ok: true })
})

// ── Analyze route ─────────────────────────────────────────────

// POST /analyze — requires auth + rate limit
app.post('/analyze', requireAuth, analyzeLimiter, async (req, res) => {
  const { jobDescription } = req.body
  if (!jobDescription || jobDescription.trim().length < 60) {
    return res.status(400).json({ error: 'Job description too short — include duties, hours, and requirements.' })
  }

  try {
    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      system: VA_LAW_SYSTEM_PROMPT,
      messages: [{
        role: 'user',
        content: `Analyze this job description for Virginia youth labor law compliance:\n\n${jobDescription}`,
      }],
    })

    const text = message.content.find(b => b.type === 'text')?.text || ''
    const clean = text.replace(/```json|```/g, '').trim()
    const analysis = JSON.parse(clean)
    res.json(analysis)
  } catch (err) {
    console.error('Anthropic error:', err.message)
    res.status(500).json({ error: 'Analysis failed. Check your API key and try again.' })
  }
})

// ── Pledge routes ─────────────────────────────────────────────

// POST /pledge — open, no auth required
app.post('/pledge', (req, res) => {
  const { org_name, contact_name, email, commitment, phone, message } = req.body
  if (!org_name || !contact_name || !email || !commitment) {
    return res.status(400).json({ error: 'org_name, contact_name, email, and commitment are required.' })
  }
  const result = db.prepare(
    'INSERT INTO pledges (org_name, contact_name, email, phone, commitment, message) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(org_name.trim(), contact_name.trim(), email.toLowerCase().trim(), phone || '', commitment, message || '')
  const created = db.prepare('SELECT * FROM pledges WHERE id = ?').get(result.lastInsertRowid)
  res.status(201).json(created)
})

// ── Admin routes ──────────────────────────────────────────────

// POST /admin/refresh
app.post('/admin/refresh', requireAdmin, async (req, res) => {
  const { jobId } = req.body

  let jobs
  if (jobId) {
    const job = db.prepare("SELECT * FROM jobs WHERE id = ? AND source_url != ''").get(jobId)
    jobs = job ? [job] : []
  } else {
    jobs = db.prepare("SELECT * FROM jobs WHERE is_seed = 1 AND source_url != ''").all()
  }

  const results = []
  let updated = 0, unchanged = 0, errors = 0

  for (const job of jobs) {
    try {
      const response = await fetch(job.source_url, { signal: AbortSignal.timeout(10000) })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const html = await response.text()

      const text = html
        .replace(/<script[\s\S]*?<\/script>/gi, '')
        .replace(/<style[\s\S]*?<\/style>/gi, '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 8000)

      const message = await client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 800,
        system: DATA_REFRESH_PROMPT,
        messages: [{ role: 'user', content: `Extract current program details from this webpage text:\n\n${text}` }],
      })

      const raw = message.content.find(b => b.type === 'text')?.text || '{}'
      const clean = raw.replace(/```json|```/g, '').trim()
      const extracted = JSON.parse(clean)

      const fieldMap = { title: 'title', pay: 'pay', hours: 'hours', description: 'description', transit: 'transit', neighborhood: 'neighborhood' }
      const changes = []
      const updates = {}

      for (const [key, col] of Object.entries(fieldMap)) {
        if (extracted[key] != null && extracted[key] !== job[col]) {
          changes.push(`${col}: "${job[col]}" → "${extracted[key]}"`)
          updates[col] = extracted[key]
        }
      }
      if (extracted.ageMin != null && extracted.ageMin !== job.age_min) {
        changes.push(`age_min: ${job.age_min} → ${extracted.ageMin}`)
        updates.age_min = extracted.ageMin
      }

      db.prepare("UPDATE jobs SET last_checked = datetime('now') WHERE id = ?").run(job.id)

      if (changes.length > 0) {
        const setClauses = Object.keys(updates).map(k => `${k} = ?`).join(', ')
        db.prepare(`UPDATE jobs SET ${setClauses} WHERE id = ?`).run(...Object.values(updates), job.id)
        updated++
        db.prepare('INSERT INTO refresh_log (job_id, status, changes) VALUES (?, ?, ?)').run(job.id, 'updated', JSON.stringify(changes))
        results.push({ jobId: job.id, title: job.title, status: 'updated', changes })
      } else {
        unchanged++
        db.prepare('INSERT INTO refresh_log (job_id, status, changes) VALUES (?, ?, ?)').run(job.id, 'no_changes', '[]')
        results.push({ jobId: job.id, title: job.title, status: 'no_changes', changes: [] })
      }
    } catch (err) {
      errors++
      console.error(`Refresh error for job ${job.id}:`, err.message)
      db.prepare('INSERT INTO refresh_log (job_id, status, changes) VALUES (?, ?, ?)').run(job.id, 'error', JSON.stringify([err.message]))
      results.push({ jobId: job.id, title: job.title, status: 'error', error: err.message })
    }
  }

  res.json({ ran: jobs.length, updated, unchanged, errors, results })
})

// GET /admin/pledges
app.get('/admin/pledges', requireAdmin, (req, res) => {
  const rows = db.prepare('SELECT * FROM pledges ORDER BY created_at DESC').all()
  res.json(rows)
})

// GET /admin/refresh/log
app.get('/admin/refresh/log', requireAdmin, (req, res) => {
  const rows = db.prepare(`
    SELECT r.*, j.title as job_title
    FROM refresh_log r
    LEFT JOIN jobs j ON r.job_id = j.id
    ORDER BY r.ran_at DESC
    LIMIT 20
  `).all()
  res.json(rows)
})

// ── Health check ──────────────────────────────────────────────
app.get('/health', (_, res) => res.json({ ok: true, jobs: db.prepare('SELECT COUNT(*) as n FROM jobs').get().n }))

app.listen(PORT, () => {
  console.log(`\n🚀 RVAWorks API running at http://localhost:${PORT}`)
  console.log(`   Jobs in DB: ${db.prepare('SELECT COUNT(*) as n FROM jobs').get().n}`)
  console.log(`   Health:     http://localhost:${PORT}/health\n`)
})
