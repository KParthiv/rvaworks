import { useState } from 'react'
import { C, btn, card, container, serif } from '../../constants'
import { submitPledge } from '../../api'

const labelStyle = {
  fontSize: 12, fontWeight: 700, color: C.muted,
  display: 'block', marginBottom: 5, letterSpacing: 0.3,
}
const fieldStyle = {
  width: '100%', border: `1.5px solid ${C.border}`,
  borderRadius: 8, padding: '10px 14px', fontSize: 14,
  background: '#fff', color: C.dark, outline: 'none',
  boxSizing: 'border-box',
}

const HOUR_RULES = [
  { group: '14–15 year olds (school days)',     rule: 'Max 3 hrs/day · max 18 hrs/week · not before 7am or after 7pm' },
  { group: '14–15 year olds (non-school days)', rule: 'Max 8 hrs/day · max 40 hrs/week · until 9pm June 1–Labor Day' },
  { group: '16–17 year olds',                   rule: 'No state hour cap · work permit still required · federal FLSA applies' },
]

const PROHIBITED = [
  'Driving on public roads as a primary job duty (all minors under 18)',
  'Roofing, demolition, excavation, or logging (all minors under 18)',
  'Manufacturing, mining, or meat packing (all minors under 18)',
  'Cooking with open flames or commercial equipment (under 16)',
  'Operating most power-driven machinery (under 16)',
  'Building or construction trades (under 16)',
]

const REQUIRED_STEPS = [
  {
    n: 1, title: 'Register as an employer in the DOLI portal',
    detail: 'Go to the Virginia Electronic Employment Certificate System and create a free employer account.',
    link: 'https://selfserviceportal.doli.virginia.gov/LaborLaw/ChildLaborPermits/', linkLabel: 'DOLI VAeECS Portal →',
  },
  {
    n: 2, title: 'Complete your section of the work permit',
    detail: "Fill in the job title, duties, hours, and your contact info. The teen and their parent complete the other sections. Takes about 5 minutes.",
    link: 'https://www.doli.virginia.gov/wp-content/uploads/2018/05/Permission-To-Employ-Form-with-Instructions.pdf', linkLabel: 'Download paper form →',
  },
  {
    n: 3, title: 'Wait for DOLI approval (24 hours)',
    detail: 'DOLI reviews and approves within one business day. You and the teen both receive the official Employment Certificate by email.',
    link: null, linkLabel: null,
  },
  {
    n: 4, title: 'Keep the original on file at your worksite',
    detail: 'Virginia law requires you to keep the signed Employment Certificate at the job site at all times. DOLI can conduct unannounced inspections.',
    link: 'https://doli.virginia.gov/programs/labor-law/youth-employment/', linkLabel: 'Full DOLI employer guide →',
  },
  {
    n: 5, title: 'Post required DOLI notices at your worksite',
    detail: 'Download and display the required child labor notices where all employees can see them. Free download from DOLI.',
    link: 'https://doli.virginia.gov/programs/labor-law/youth-employment/', linkLabel: 'Download notices →',
  },
]

const COMMITMENTS = [
  { value: 'post',      label: 'Post a teen-friendly job on RVAWorks' },
  { value: 'consider',  label: 'Actively consider teens for open roles' },
  { value: 'shadow',    label: 'Offer job shadowing or informational interviews' },
  { value: 'partner',   label: 'Become an OCWB Youth Works partner employer' },
]

export function HireATeen({ onBack }) {
  const [view, setView] = useState('onepager')
  const [form, setForm] = useState({ org_name: '', contact_name: '', email: '', phone: '', commitment: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handlePledge = async () => {
    if (!form.org_name || !form.contact_name || !form.email || !form.commitment)
      return setError('Please fill in all required fields.')
    setLoading(true); setError('')
    try {
      await submitPledge(form)
      setView('success')
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const printOnePager = () => window.print()

  // ── Success ───────────────────────────────────────────────────
  if (view === 'success') {
    return (
      <div style={{ padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ fontSize: 52, marginBottom: 16 }}>🤝</div>
        <h2 style={{ ...serif, fontSize: 28, color: C.forest, marginBottom: 10 }}>Thank you for pledging!</h2>
        <p style={{ color: C.muted, marginBottom: 28, fontSize: 15, maxWidth: 480, margin: '0 auto 28px' }}>
          Your commitment has been recorded. The Richmond youth employment ecosystem is stronger because of employers like you.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => setView('onepager')} style={{ ...btn(C.forest), fontSize: 14 }}>
            ← Back to One-Pager
          </button>
          <a
            href="https://www.rva.gov/community-wealth-building/youth-engagement-services"
            target="_blank" rel="noreferrer"
            style={{ ...btn(C.amber, C.dark), fontSize: 14, textDecoration: 'none' }}
          >
            Become an OCWB Partner →
          </a>
        </div>
      </div>
    )
  }

  // ── Pledge form ───────────────────────────────────────────────
  if (view === 'pledge') {
    return (
      <div style={{ padding: '32px 0 60px' }}>
        <div style={{ ...container, maxWidth: 560 }}>
          <button onClick={() => setView('onepager')}
            style={{ ...btn('transparent', C.muted), border: 'none', padding: '0 0 20px', fontSize: 14 }}>
            ← Back to One-Pager
          </button>

          <h2 style={{ ...serif, fontSize: 26, color: C.forest, margin: '0 0 8px' }}>
            Pledge to Hire Richmond Youth
          </h2>
          <p style={{ color: C.muted, fontSize: 14, marginBottom: 28, lineHeight: 1.6 }}>
            Join Richmond employers committed to giving teens their first work experience.
            Your pledge is recorded in the RVAWorks system and shared with OCWB.
          </p>

          <div style={{ ...card({ padding: '28px 32px' }) }}>
            {[
              { label: 'Organization name *', key: 'org_name',     type: 'text',  ph: 'Proper Pie Co.' },
              { label: 'Your name *',         key: 'contact_name', type: 'text',  ph: 'Jane Smith' },
              { label: 'Work email *',        key: 'email',        type: 'email', ph: 'jane@yourorg.com' },
              { label: 'Phone (optional)',    key: 'phone',        type: 'tel',   ph: '(804) 555-0100' },
            ].map(({ label, key, type, ph }) => (
              <div key={key} style={{ marginBottom: 16 }}>
                <label style={labelStyle}>{label}</label>
                <input type={type} value={form[key]} onChange={e => set(key, e.target.value)}
                  placeholder={ph} style={fieldStyle} />
              </div>
            ))}

            <div style={{ marginBottom: 16 }}>
              <label style={labelStyle}>I am committing to: *</label>
              {COMMITMENTS.map(c => (
                <label key={c.value} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, cursor: 'pointer' }}>
                  <input
                    type="radio" name="commitment" value={c.value}
                    checked={form.commitment === c.value}
                    onChange={() => set('commitment', c.value)}
                    style={{ accentColor: C.forest, width: 16, height: 16 }}
                  />
                  <span style={{ fontSize: 14, color: C.dark }}>{c.label}</span>
                </label>
              ))}
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={labelStyle}>Message or questions (optional)</label>
              <textarea
                value={form.message}
                onChange={e => set('message', e.target.value)}
                placeholder="Any questions about hiring teens, or notes for OCWB..."
                style={{ ...fieldStyle, minHeight: 100, resize: 'vertical', lineHeight: 1.6 }}
              />
            </div>

            {error && (
              <div style={{ color: C.rust, fontSize: 13, marginBottom: 14, fontWeight: 600 }}>
                ⚠ {error}
              </div>
            )}

            <button
              onClick={handlePledge}
              disabled={loading}
              style={{ ...btn(loading ? C.muted : C.forest), width: '100%', fontSize: 15, padding: '13px 0', textAlign: 'center' }}
            >
              {loading ? 'Submitting...' : '🤝 Submit Pledge'}
            </button>

            <p style={{ fontSize: 11, color: C.muted, textAlign: 'center', marginTop: 12, lineHeight: 1.6 }}>
              Your information is shared with the City of Richmond OCWB youth employment team only.
              Not published publicly.
            </p>
          </div>
        </div>
      </div>
    )
  }

  // ── One-pager ─────────────────────────────────────────────────
  return (
    <div style={{ padding: '32px 0 60px' }}>
      <div style={{ ...container, maxWidth: 760 }}>
        <button onClick={onBack}
          style={{ ...btn('transparent', C.muted), border: 'none', padding: '0 0 20px', fontSize: 14 }}>
          ← Back
        </button>

        {/* Header */}
        <div style={{ ...card({ background: C.forest, border: 'none', padding: '28px 32px', marginBottom: 4 }) }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: C.amber, letterSpacing: 1, marginBottom: 8 }}>
            RICHMOND EMPLOYER GUIDE
          </div>
          <h1 style={{ ...serif, fontSize: 30, fontWeight: 800, color: '#fff', margin: '0 0 10px' }}>
            Hire a Teen in RVA
          </h1>
          <p style={{ color: '#ffffff99', fontSize: 14, margin: '0 0 20px', lineHeight: 1.6 }}>
            Everything Richmond employers need to hire youth legally and confidently —
            plain language, direct DOLI links, no legal jargon.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button onClick={() => setView('pledge')}
              style={{ ...btn(C.amber, C.dark), fontSize: 14 }}>
              🤝 Pledge to Hire Richmond Youth
            </button>
            <button onClick={printOnePager}
              style={{ ...btn('transparent', '#fff'), border: '1.5px solid #ffffff50', fontSize: 14 }}>
              🖨 Print / Save as PDF
            </button>
          </div>
        </div>

        {/* Fine warning */}
        <div style={{ ...card({ background: C.rustLight, border: `1px solid ${C.rust}40`, padding: '14px 20px', marginBottom: 24 }) }}>
          <span style={{ fontSize: 13, color: C.muted }}>
            <strong style={{ color: C.rust }}>Why this matters:</strong> Federal child labor violations
            carry fines up to <strong>$10,000 per violation</strong>. The good news: the process is
            straightforward and DOLI is here to help, not catch you out.{' '}
            <a href="https://doli.virginia.gov/programs/labor-law/youth-employment/"
              target="_blank" rel="noreferrer"
              style={{ color: C.rust, fontWeight: 700 }}>
              DOLI Youth Employment →
            </a>
          </span>
        </div>

        {/* 5 steps */}
        <h2 style={{ ...serif, fontSize: 22, color: C.forest, margin: '0 0 6px' }}>
          5 Steps to Hire a Teen Legally
        </h2>
        <p style={{ color: C.muted, fontSize: 13, marginBottom: 20 }}>
          All required before a minor's first day of work.
        </p>
        {REQUIRED_STEPS.map((step, i) => (
          <div key={step.n} style={{ display: 'flex', gap: 18, marginBottom: 14 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 99,
              background: i === 0 ? C.amber : C.forest,
              color: '#fff', display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontWeight: 800, fontSize: 15,
              flexShrink: 0, marginTop: 3, ...serif,
            }}>{step.n}</div>
            <div style={{ ...card({ flex: 1, padding: '14px 18px' }) }}>
              <div style={{ fontWeight: 700, color: C.dark, marginBottom: 5, fontSize: 14 }}>{step.title}</div>
              <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.6, marginBottom: step.link ? 10 : 0 }}>{step.detail}</div>
              {step.link && (
                <a href={step.link} target="_blank" rel="noreferrer"
                  style={{ ...btn(C.forest, '#fff'), fontSize: 12, padding: '6px 14px', display: 'inline-block', textDecoration: 'none' }}>
                  {step.linkLabel}
                </a>
              )}
            </div>
          </div>
        ))}

        {/* Hour rules */}
        <h2 style={{ ...serif, fontSize: 22, color: C.forest, margin: '28px 0 16px' }}>
          Hour Rules at a Glance
        </h2>
        <div style={{ marginBottom: 24 }}>
          {HOUR_RULES.map(r => (
            <div key={r.group} style={{ ...card({ padding: '14px 18px', marginBottom: 8 }), display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div style={{ fontWeight: 700, color: C.forest, fontSize: 13, minWidth: 220, flexShrink: 0 }}>{r.group}</div>
              <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.6 }}>{r.rule}</div>
            </div>
          ))}
        </div>

        {/* Prohibited */}
        <h2 style={{ ...serif, fontSize: 22, color: C.forest, margin: '0 0 16px' }}>
          Prohibited Tasks for Minors
        </h2>
        <div style={{ ...card({ background: C.rustLight, border: `1px solid ${C.rust}40`, padding: '18px 22px', marginBottom: 28 }) }}>
          {PROHIBITED.map((p, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, marginBottom: i < PROHIBITED.length - 1 ? 10 : 0, fontSize: 13 }}>
              <span style={{ color: C.rust, fontWeight: 800, flexShrink: 0 }}>✕</span>
              <span style={{ color: C.dark }}>{p}</span>
            </div>
          ))}
          <a href="https://doli.virginia.gov/programs/labor-law/youth-employment/"
            target="_blank" rel="noreferrer"
            style={{ fontSize: 12, color: C.rust, fontWeight: 700, display: 'inline-block', marginTop: 12 }}>
            Full prohibited occupations list from DOLI →
          </a>
        </div>

        {/* Record-keeping */}
        <h2 style={{ ...serif, fontSize: 22, color: C.forest, margin: '0 0 16px' }}>
          Record-Keeping Requirements
        </h2>
        <div style={{ ...card({ padding: '18px 22px', marginBottom: 28 }) }}>
          {[
            'Keep the signed Employment Certificate at the worksite at all times',
            'Maintain time records showing start and end times for each shift',
            'Keep proof of age documents on file',
            'Post required DOLI child labor notices where employees can see them',
            'DOLI can conduct unannounced inspections — have documents ready',
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, marginBottom: i < 4 ? 10 : 0, fontSize: 13 }}>
              <span style={{ color: C.sage, fontWeight: 800, flexShrink: 0 }}>✓</span>
              <span style={{ color: C.dark }}>{item}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ ...card({ background: C.sageLight, border: `1px solid ${C.sage}40`, padding: '24px 28px', textAlign: 'center' }) }}>
          <h3 style={{ ...serif, fontSize: 20, color: C.forest, margin: '0 0 8px' }}>
            Ready to hire a Richmond teen?
          </h3>
          <p style={{ color: C.muted, fontSize: 13, margin: '0 0 20px', lineHeight: 1.6 }}>
            Sign the pledge and get connected with the City of Richmond's
            Office of Community Wealth Building — they'll match you with
            prepared, age-eligible candidates.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => setView('pledge')}
              style={{ ...btn(C.forest), fontSize: 14 }}>
              🤝 Pledge to Hire →
            </button>
            <a
              href="https://www.rva.gov/community-wealth-building/youth-engagement-services"
              target="_blank" rel="noreferrer"
              style={{ ...btn(C.amber, C.dark), fontSize: 14, textDecoration: 'none' }}
            >
              Partner with OCWB →
            </a>
          </div>
        </div>

      </div>
    </div>
  )
}
