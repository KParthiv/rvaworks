import { useState } from 'react'
import { C, btn, card, tag, container, serif } from '../../constants'

// ── Data status badge ─────────────────────────────────────────
function DataBadge({ status, note }) {
  const [open, setOpen] = useState(false)
  const isVerified = status === 'verified'
  const color = isVerified ? C.sage : C.amber
  const bg = isVerified ? C.sageLight : C.amberLight
  const label = isVerified ? '✓ Verified listing' : '~ Curated listing'

  return (
    <div style={{ position: 'relative' }}>
      <button
        onClick={e => { e.stopPropagation(); setOpen(o => !o) }}
        style={{
          background: bg,
          color,
          border: `1px solid ${color}40`,
          borderRadius: 20,
          padding: '3px 10px',
          fontSize: 11,
          fontWeight: 700,
          cursor: 'pointer',
        }}
      >
        {label}
      </button>
      {open && (
        <div onClick={e => e.stopPropagation()} style={{
          position: 'absolute', top: 28, left: 0, zIndex: 10,
          background: C.card, border: `1px solid ${C.border}`,
          borderRadius: 8, padding: '10px 14px', width: 280,
          fontSize: 12, color: C.muted, lineHeight: 1.6,
          boxShadow: '0 4px 16px #0002',
        }}>
          {note || 'Always verify current availability directly with the program or employer.'}
          <div style={{ marginTop: 6, color: C.rust, fontSize: 11, fontWeight: 600 }}>
            Never rely solely on this listing — contact the org directly.
          </div>
        </div>
      )}
    </div>
  )
}

// ── Job Board (listing view) ───────────────────────────────────
export function JobBoard({ jobs, loading, onSelect, onChecklist, onPermit, onPermitKit }) {
  const [filter, setFilter] = useState({ type: 'all', age: '' })

  const filtered = jobs.filter(j => {
    if (filter.type !== 'all' && j.type !== filter.type) return false
    if (filter.age && j.ageMin > parseInt(filter.age)) return false
    return true
  })

  return (
    <div style={{ padding: '36px 0 60px' }}>
      <div style={container}>

        {/* Hero */}
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ ...serif, fontSize: 38, fontWeight: 800, color: C.forest, margin: '0 0 10px', lineHeight: 1.15 }}>
            Your First Job in Richmond<br />Starts Here
          </h1>
          <p style={{ color: C.muted, fontSize: 16, margin: '0 0 20px', maxWidth: 540 }}>
            Real Richmond programs for teens — plus everything you need to apply.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button onClick={onChecklist} style={{ ...btn(C.amber, C.dark), fontSize: 14 }}>
              📋 My Document Checklist
            </button>
            <button onClick={onPermit}
              style={{ ...btn('transparent', C.forest), border: `1.5px solid ${C.forest}`, fontSize: 14 }}>
              📄 Work Permit Guide
            </button>
            <button onClick={onPermitKit}
              style={{ ...btn(C.forest, C.white), fontSize: 14, border: `2px solid ${C.amber}` }}>
              🎒 14-15 First Job Kit
            </button>
          </div>
        </div>

        {/* Data integrity notice */}
        <div style={{
          ...card({ padding: '12px 18px', marginBottom: 24, background: C.amberLight, border: `1px solid ${C.amber}40` })
        }}>
          <span style={{ fontSize: 13, color: C.muted }}>
            <strong style={{ color: C.dark }}>About these listings:</strong> Programs marked <strong>✓ Verified</strong> have been confirmed against official sources as of March 2026.
            Always contact the program directly to confirm current availability, application windows, and eligibility.
            GRTC is fare-free — <a href="https://www.ridegrtc.com" target="_blank" rel="noreferrer" style={{ color: C.amber, fontWeight: 700 }}>ridegrtc.com</a>
          </span>
        </div>

        {/* Filter bar */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 28, flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: C.muted, letterSpacing: 1 }}>FILTER:</span>
          {['all', 'Summer', 'Part-time', 'Internship'].map(t => (
            <button key={t}
              onClick={() => setFilter(f => ({ ...f, type: t }))}
              style={{
                ...btn(filter.type === t ? C.forest : 'transparent', filter.type === t ? C.white : C.forest),
                border: `1.5px solid ${filter.type === t ? C.forest : C.border}`,
                fontSize: 13, padding: '6px 16px',
              }}
            >
              {t === 'all' ? 'All Programs' : t}
            </button>
          ))}
          <select
            value={filter.age}
            onChange={e => setFilter(f => ({ ...f, age: e.target.value }))}
            style={{ border: `1.5px solid ${C.border}`, borderRadius: 8, padding: '7px 13px', fontSize: 13, background: C.white, color: C.dark, cursor: 'pointer' }}
          >
            <option value="">Any age</option>
            {[14, 15, 16, 17].map(a => <option key={a} value={a}>I'm {a}</option>)}
          </select>
        </div>

        {/* Grid */}
        {loading
          ? <div style={{ textAlign: 'center', padding: '60px 0', color: C.muted }}>Loading programs...</div>
          : filtered.length === 0
            ? <div style={{ textAlign: 'center', padding: '60px 0', color: C.muted }}>No programs match this filter.</div>
            : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: 20 }}>
                {filtered.map(job => <JobCard key={job.id} job={job} onClick={() => onSelect(job)} />)}
              </div>
            )
        }
      </div>
    </div>
  )
}

// ── Job Card ──────────────────────────────────────────────────
function JobCard({ job, onClick }) {
  const [hover, setHover] = useState(false)
  const typeColor = job.type === 'Summer' ? C.amber
    : job.type === 'Internship' ? C.sage : C.rust

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        ...card(),
        cursor: 'pointer',
        transform: hover ? 'translateY(-3px)' : 'none',
        boxShadow: hover ? '0 8px 24px #0000001a' : 'none',
        transition: 'transform .18s, box-shadow .18s',
      }}
    >
      {/* Row 1: type badge + age pill + verified badge */}
      <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:10, flexWrap:'wrap' }}>
        <span style={tag(typeColor)}>{job.type}</span>
        <span style={{
          background:`${C.forest}14`, color:C.forest,
          border:`1px solid ${C.forest}30`, borderRadius:20,
          padding:'3px 10px', fontSize:11, fontWeight:700,
        }}>Age {job.ageMin}+</span>
        <div style={{ marginLeft:'auto' }}>
          <DataBadge status={job.dataStatus} note={job.dataNote} />
        </div>
      </div>

      {/* Title + org + location */}
      <h3 style={{ ...serif, fontSize:16, fontWeight:800, color:C.dark, margin:'0 0 3px', lineHeight:1.3 }}>
        {job.title}
      </h3>
      <div style={{ color:C.forest, fontWeight:700, fontSize:13, marginBottom:3 }}>
        {job.employer}
      </div>
      <div style={{ color:C.muted, fontSize:12, marginBottom:10 }}>
        📍 {job.neighborhood}
      </div>

      {/* Tags */}
      {job.tags?.length > 0 && (
        <div style={{ display:'flex', flexWrap:'wrap', gap:5, marginBottom:12 }}>
          {job.tags.map((t, i) => (
            <span key={i} style={{
              background:C.amberLight, color:C.amber,
              border:`1px solid ${C.amber}40`,
              borderRadius:4, padding:'2px 8px',
              fontSize:11, fontWeight:600,
            }}>{t}</span>
          ))}
        </div>
      )}

      <div style={{ borderTop:`1px solid ${C.border}`, marginBottom:10 }} />

      {/* Pay rate */}
      <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:8 }}>
        <span style={{ fontSize:13 }}>💰</span>
        <span style={{ fontSize:13, fontWeight:700, color:C.sage }}>{job.pay}</span>
      </div>

      {/* Transit cue */}
      <div style={{ display:'flex', alignItems:'flex-start', gap:6 }}>
        <span style={{ fontSize:13, marginTop:1 }}>🚌</span>
        <span style={{ fontSize:12, color:C.muted, lineHeight:1.5 }}>{job.transit}</span>
      </div>
    </div>
  )
}

// ── Job Detail ────────────────────────────────────────────────
export function JobDetail({ job, onBack, onChecklist }) {
  const typeColor = job.type === 'Summer' ? C.amber : job.type === 'Internship' ? C.sage : C.rust

  return (
    <div style={{ padding: '32px 0 60px' }}>
      <div style={container}>
        <button onClick={onBack}
          style={{ ...btn('transparent', C.muted), border: 'none', padding: '0 0 20px', fontSize: 14 }}>
          ← Back to Programs
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 28 }}>

          {/* Left col */}
          <div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 14 }}>
              <span style={tag(typeColor)}>{job.type}</span>
              <DataBadge status={job.dataStatus} note={job.dataNote} />
            </div>
            <h1 style={{ ...serif, fontSize: 28, fontWeight: 800, color: C.dark, margin: '0 0 6px' }}>{job.title}</h1>
            <div style={{ fontSize: 17, color: C.forest, fontWeight: 700, marginBottom: 4 }}>{job.employer}</div>
            <div style={{ color: C.muted, fontSize: 14, marginBottom: 20 }}>📍 {job.location} · {job.neighborhood}</div>

            {/* Data note */}
            {job.dataNote && (
              <div style={{ ...card({ background: C.sageLight, border: `1px solid ${C.sage}40`, padding: '10px 16px', marginBottom: 18 }) }}>
                <div style={{ fontSize: 12, color: C.sage, fontWeight: 700, marginBottom: 3 }}>Source verification</div>
                <div style={{ fontSize: 12, color: C.muted }}>{job.dataNote}</div>
              </div>
            )}

            <div style={{ ...card(), marginBottom: 20, lineHeight: 1.75, color: C.dark, fontSize: 15 }}>
              {job.description}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {[
                ['💰', 'Pay', job.pay],
                ['⏰', 'Schedule', job.hours],
                ['🚌', 'Transit', job.transit],
                ['👤', 'Min. Age', `${job.ageMin} years old`],
              ].map(([icon, label, value]) => (
                <div key={label} style={{ ...card({ padding: '14px 18px' }) }}>
                  <div style={{ fontSize: 11, color: C.muted, fontWeight: 700, letterSpacing: 0.5, marginBottom: 5 }}>{icon} {label.toUpperCase()}</div>
                  <div style={{ fontWeight: 700, color: C.dark, fontSize: 13 }}>{value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right col */}
          <div>
            <div style={{ ...card(), marginBottom: 16 }}>
              <div style={{ fontWeight: 700, color: C.forest, fontSize: 15, marginBottom: 14, ...serif }}>
                What You'll Need
              </div>
              {job.requirements.map((r, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 10, fontSize: 14 }}>
                  <span style={{ color: C.sage, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>✓</span>
                  <span style={{ color: C.dark }}>{r}</span>
                </div>
              ))}
            </div>

            <button onClick={onChecklist}
              style={{ ...btn(C.amber, C.dark), width: '100%', fontSize: 15, marginBottom: 10, textAlign: 'center' }}>
              📋 Start My Document Checklist
            </button>

            <a
              href={job.applyUrl}
              target="_blank"
              rel="noreferrer"
              style={{ ...btn(C.forest, C.white), width: '100%', fontSize: 15, textAlign: 'center', display: 'block' }}
            >
              Go to Official Program Page →
            </a>

            <p style={{ fontSize: 11, color: C.muted, textAlign: 'center', marginTop: 10, lineHeight: 1.6 }}>
              Verify current availability, application deadlines, and eligibility directly with the program. This listing was last reviewed March 2026.
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}
