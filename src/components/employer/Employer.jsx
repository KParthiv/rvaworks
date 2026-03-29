import { useState } from 'react'
import { C, btn, card, container, tag, serif, input } from '../../constants'
import { analyzeJD } from '../../api'

// ── Employer Home ─────────────────────────────────────────────
export function EmployerHome({ onStart, onHireATeen }) {
  return (
    <div style={{ padding: '48px 0 60px' }}>
      <div style={{ ...container, maxWidth: 820 }}>

        <h1 style={{ ...serif, fontSize: 36, fontWeight: 800, color: C.forest, margin: '0 0 12px', lineHeight: 1.2 }}>
          Hire Richmond Youth.<br />Do It Right.
        </h1>
        <p style={{ color: C.muted, fontSize: 16, marginBottom: 36, maxWidth: 560 }}>
          Paste your job description and get an instant Virginia youth labor law analysis — then post directly to Richmond teen job seekers.
        </p>

        {/* How it works */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18, marginBottom: 36 }}>
          {[
            { icon: '📋', step: '1', title: 'Paste your JD', desc: 'Drop in your job description — any format works.' },
            { icon: '⚖️', step: '2', title: 'Get law analysis', desc: 'AI flags VA youth labor law considerations for your role.' },
            { icon: '🚀', step: '3', title: 'Post to teens', desc: 'Go live on the job board instantly. Free.' },
          ].map(({ icon, step, title, desc }) => (
            <div key={step} style={{ ...card({ textAlign: 'center', padding: '28px 20px' }) }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: C.muted, letterSpacing: 1, marginBottom: 6 }}>STEP {step}</div>
              <div style={{ fontWeight: 700, color: C.dark, marginBottom: 6, fontSize: 15 }}>{title}</div>
              <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.5 }}>{desc}</div>
            </div>
          ))}
        </div>

        <button onClick={onStart} style={{ ...btn(C.amber, C.dark), fontSize: 16, padding: '14px 32px' }}>
          Analyze & Post a Job →
        </button>

        {/* Hire a Teen guide card */}
        <div style={{ marginTop: 24, ...card({ background: C.sageLight, border: `1px solid ${C.sage}40`, padding: '20px 24px' }) }}>
          <div style={{ fontWeight: 700, color: C.forest, fontSize: 15, marginBottom: 6 }}>
            Not sure about the rules?
          </div>
          <p style={{ fontSize: 13, color: C.muted, margin: '0 0 14px', lineHeight: 1.6 }}>
            Read the plain-language "Hire a Teen in RVA" guide — covers hour
            rules, prohibited tasks, permit steps, and record-keeping.
            Includes a pledge form to connect with OCWB.
          </p>
          <button onClick={onHireATeen} style={{ ...btn(C.forest), fontSize: 13 }}>
            📋 Hire a Teen in RVA Guide →
          </button>
        </div>

        {/* Disclaimer */}
        <div style={{ marginTop: 24, ...card({ background: C.amberLight, border: `1px solid ${C.amber}40`, padding: '14px 20px' }) }}>
          <span style={{ fontSize: 13, color: C.muted }}>
            ⚠️ This tool provides <strong>guidance only</strong> — not legal advice. Always verify requirements with the{' '}
            <a href="https://www.doli.virginia.gov" target="_blank" rel="noreferrer" style={{ color: C.amber, fontWeight: 700 }}>
              Virginia Department of Labor and Industry (DOLI)
            </a>{' '}
            before hiring a minor.
          </span>
        </div>
      </div>
    </div>
  )
}

// ── JD Analyzer ───────────────────────────────────────────────
export function JDAnalyzer({ onBack, onAnalyzed, token }) {
  const [jd, setJd] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const analyze = async () => {
    if (jd.trim().length < 60) {
      setError('Please paste a fuller job description — at least a few sentences about the role and responsibilities.')
      return
    }
    setLoading(true)
    setError('')

    try {
      const parsed = await analyzeJD(jd, token)
      onAnalyzed(parsed, jd)
    } catch (e) {
      console.error(e)
      setError('Analysis failed. Make sure the backend server is running on port 3001.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: '32px 0 60px' }}>
      <div style={{ ...container, maxWidth: 720 }}>
        <button onClick={onBack}
          style={{ ...btn('transparent', C.muted), border: 'none', padding: '0 0 20px', fontSize: 14 }}>
          ← Back
        </button>

        <h2 style={{ ...serif, fontSize: 28, fontWeight: 800, color: C.forest, margin: '0 0 8px' }}>
          Paste Your Job Description
        </h2>
        <p style={{ color: C.muted, marginBottom: 20 }}>
          Include the role title, responsibilities, hours, and any physical requirements. The more detail you give, the better the analysis.
        </p>

        <textarea
          value={jd}
          onChange={e => setJd(e.target.value)}
          placeholder="Example:&#10;&#10;Summer Cafe Associate — 15–20 hrs/week, weekends required. Duties include taking orders at the register, preparing cold drinks, busing tables, and light food prep (no cooking). Fast-paced environment. Friendly, reliable candidates only. Must be able to stand for extended periods."
          style={{
            ...input({ minHeight: 240, resize: 'vertical', lineHeight: 1.7, padding: '14px 16px' }),
          }}
        />

        {error && (
          <div style={{ color: C.rust, fontSize: 13, marginTop: 8, fontWeight: 600 }}>{error}</div>
        )}

        <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
          <button
            onClick={analyze}
            disabled={loading}
            style={{ ...btn(loading ? C.muted : C.amber, C.dark), fontSize: 15, opacity: loading ? 0.7 : 1 }}
          >
            {loading ? '⏳ Analyzing against VA law...' : '⚖️ Analyze for VA Youth Law →'}
          </button>
        </div>

        {loading && (
          <p style={{ fontSize: 13, color: C.muted, marginTop: 12 }}>
            Checking your job description against Virginia youth employment law. This takes 5–10 seconds.
          </p>
        )}
      </div>
    </div>
  )
}

// ── Post Job Form ─────────────────────────────────────────────
export function PostJobForm({ analysis, jdText, onPost, onBack }) {
  const riskColor = { low: C.sage, medium: C.amber, high: C.rust }
  const riskBg = { low: C.sageLight, medium: C.amberLight, high: C.rustLight }

  const [form, setForm] = useState({
    title: '',
    employer: '',
    location: '',
    neighborhood: '',
    type: 'Summer',
    ageMin: String(analysis?.minimumAge || 16),
    hours: '',
    pay: '',
    transit: '',
    applyUrl: '',
  })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const isValid = form.title && form.employer && form.location

  const submit = () => {
    if (!isValid) return
    onPost({
      ...form,
      ageMin: parseInt(form.ageMin) || 16,
      description: jdText.length > 500 ? jdText.slice(0, 497) + '...' : jdText,
      requirements: analysis?.requiredSteps?.length
        ? analysis.requiredSteps
        : ['Work permit required', 'Parental consent required'],
      tags: [form.type],
    })
  }

  const fieldStyle = { ...input({ marginBottom: 0 }) }
  const labelStyle = { fontSize: 12, fontWeight: 700, color: C.muted, display: 'block', marginBottom: 5, letterSpacing: 0.3 }

  return (
    <div style={{ padding: '32px 0 60px' }}>
      <div style={container}>
        <button onClick={onBack}
          style={{ ...btn('transparent', C.muted), border: 'none', padding: '0 0 20px', fontSize: 14 }}>
          ← Edit Job Description
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>

          {/* Analysis panel */}
          <div>
            <h2 style={{ ...serif, fontSize: 24, color: C.forest, margin: '0 0 16px' }}>Law Analysis</h2>

            {/* Risk badge */}
            <div style={{
              ...card({
                marginBottom: 16,
                borderLeft: `4px solid ${riskColor[analysis?.complianceRisk] || C.sage}`,
                background: riskBg[analysis?.complianceRisk] || C.sageLight,
                padding: '16px 20px',
              })
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span style={{ fontWeight: 700, color: C.dark }}>Compliance Risk</span>
                <span style={{
                  ...tag(riskColor[analysis?.complianceRisk] || C.sage),
                  textTransform: 'uppercase',
                  fontSize: 11,
                  letterSpacing: 0.5,
                }}>
                  {analysis?.complianceRisk || 'low'}
                </span>
              </div>
              <p style={{ fontSize: 13, color: C.muted, margin: 0, lineHeight: 1.7 }}>{analysis?.summary}</p>
            </div>

            {/* Min age */}
            <div style={{ ...card({ marginBottom: 12, padding: '14px 18px' }) }}>
              <div style={{ fontWeight: 700, color: C.dark, marginBottom: 4, fontSize: 14 }}>
                Minimum Age: {analysis?.minimumAge}+
              </div>
              <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.6 }}>{analysis?.ageRationale}</div>
            </div>

            {/* Hour restrictions */}
            {analysis?.hourRestrictions && (
              <div style={{ ...card({ marginBottom: 12, padding: '14px 18px' }) }}>
                <div style={{ fontWeight: 700, color: C.dark, marginBottom: 4, fontSize: 14 }}>Hour Rules</div>
                <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.6 }}>{analysis.hourRestrictions}</div>
              </div>
            )}

            {/* Concerns */}
            {analysis?.prohibitedConcerns?.length > 0 && (
              <div style={{ ...card({ background: C.rustLight, border: `1px solid ${C.rust}40`, marginBottom: 12, padding: '14px 18px' }) }}>
                <div style={{ fontWeight: 700, color: C.rust, marginBottom: 8, fontSize: 14 }}>⚠️ Concerns to Address</div>
                {analysis.prohibitedConcerns.map((c, i) => (
                  <div key={i} style={{ fontSize: 13, color: C.dark, marginBottom: 5, lineHeight: 1.5 }}>• {c}</div>
                ))}
              </div>
            )}

            {/* Recommendations */}
            {analysis?.recommendations?.length > 0 && (
              <div style={{ ...card({ background: C.amberLight, padding: '14px 18px' }) }}>
                <div style={{ fontWeight: 700, color: C.dark, marginBottom: 8, fontSize: 14 }}>Recommendations for Your JD</div>
                {analysis.recommendations.map((r, i) => (
                  <div key={i} style={{ fontSize: 13, color: C.muted, marginBottom: 5, lineHeight: 1.5 }}>• {r}</div>
                ))}
              </div>
            )}
          </div>

          {/* Post form */}
          <div>
            <h2 style={{ ...serif, fontSize: 24, color: C.forest, margin: '0 0 16px' }}>Post This Job</h2>

            {/* Fields */}
            {[
              { label: 'Job Title *', key: 'title', placeholder: 'e.g. Summer Camp Counselor' },
              { label: 'Organization *', key: 'employer', placeholder: 'Your business or org name' },
              { label: 'Address *', key: 'location', placeholder: 'Street address, Richmond' },
              { label: 'Neighborhood', key: 'neighborhood', placeholder: 'e.g. Northside, East End' },
              { label: 'Pay / Stipend', key: 'pay', placeholder: 'e.g. $12/hr or Unpaid (school credit)' },
              { label: 'Schedule / Hours', key: 'hours', placeholder: 'e.g. Mon–Fri, 9am–1pm' },
              { label: 'Nearest Bus Route', key: 'transit', placeholder: 'e.g. Route 7 (Laburnum Ave)' },
              { label: 'Application URL', key: 'applyUrl', placeholder: 'https://yoursite.com/apply' },
            ].map(({ label, key, placeholder }) => (
              <div key={key} style={{ marginBottom: 14 }}>
                <label style={labelStyle}>{label}</label>
                <input
                  value={form[key]}
                  onChange={e => set(key, e.target.value)}
                  placeholder={placeholder}
                  style={fieldStyle}
                />
              </div>
            ))}

            {/* Type + Age row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 20 }}>
              <div>
                <label style={labelStyle}>Job Type</label>
                <select value={form.type} onChange={e => set('type', e.target.value)}
                  style={{ ...input(), cursor: 'pointer' }}>
                  {['Summer', 'Part-time', 'Internship'].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Min. Age</label>
                <input
                  type="number"
                  min="14" max="17"
                  value={form.ageMin}
                  onChange={e => set('ageMin', e.target.value)}
                  style={input()}
                />
              </div>
            </div>

            <button
              onClick={submit}
              disabled={!isValid}
              style={{ ...btn(isValid ? C.forest : C.border, isValid ? C.white : C.muted), width: '100%', fontSize: 15, padding: '14px 0', textAlign: 'center' }}
            >
              🚀 Post Job to Teen Board
            </button>

            <p style={{ fontSize: 11, color: C.muted, textAlign: 'center', marginTop: 10, lineHeight: 1.6 }}>
              By posting you confirm this is a real opportunity. Listings are advisory — verify all legal requirements with DOLI before hiring.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Success Screen ────────────────────────────────────────────
export function SuccessScreen({ onReset }) {
  return (
    <div style={{ padding: '80px 24px', textAlign: 'center' }}>
      <div style={{ fontSize: 52, marginBottom: 16 }}>🎉</div>
      <h2 style={{ ...serif, fontSize: 30, color: C.forest, marginBottom: 10 }}>Job Posted!</h2>
      <p style={{ color: C.muted, marginBottom: 28, fontSize: 15 }}>
        Your listing is now visible to Richmond teens browsing the job board.
      </p>
      <button onClick={onReset} style={{ ...btn(C.forest), fontSize: 15 }}>
        Post Another Job
      </button>
    </div>
  )
}
