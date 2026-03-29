import { C, btn, card, container, serif } from '../../constants'
import { CHECKLIST_ITEMS } from '../../constants'

// ── Document Checklist ────────────────────────────────────────
export function DocumentChecklist({ checked, toggle, onBack, onPermit }) {
  const done = CHECKLIST_ITEMS.filter(i => checked[i.id]).length
  const pct = Math.round((done / CHECKLIST_ITEMS.length) * 100)

  return (
    <div style={{ padding: '32px 0 60px' }}>
      <div style={{ ...container, maxWidth: 680 }}>
        <button onClick={onBack}
          style={{ ...btn('transparent', C.muted), border: 'none', padding: '0 0 20px', fontSize: 14 }}>
          ← Back to Jobs
        </button>

        <h1 style={{ ...serif, fontSize: 30, fontWeight: 800, color: C.forest, margin: '0 0 6px' }}>
          Your Document Checklist
        </h1>
        <p style={{ color: C.muted, marginBottom: 28 }}>
          Check off each item as you gather it. Nothing you enter here is saved or stored.
        </p>

        {/* Progress */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: C.muted }}>Progress</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: done === CHECKLIST_ITEMS.length ? C.sage : C.amber }}>
              {done}/{CHECKLIST_ITEMS.length} items ready
            </span>
          </div>
          <div style={{ background: C.border, borderRadius: 99, height: 8, overflow: 'hidden' }}>
            <div style={{
              background: done === CHECKLIST_ITEMS.length ? C.sage : C.amber,
              width: `${pct}%`,
              height: '100%',
              borderRadius: 99,
              transition: 'width .4s ease',
            }} />
          </div>
        </div>

        {/* Items */}
        {CHECKLIST_ITEMS.map(item => (
          <div
            key={item.id}
            onClick={() => toggle(item.id)}
            style={{
              ...card({
                marginBottom: 12,
                cursor: 'pointer',
                display: 'flex',
                gap: 16,
                alignItems: 'flex-start',
                border: checked[item.id] ? `2px solid ${C.sage}` : `1px solid ${C.border}`,
                background: checked[item.id] ? C.sageLight : C.card,
                padding: '16px 20px',
              })
            }}
          >
            {/* Checkbox */}
            <div style={{
              width: 22,
              height: 22,
              borderRadius: 6,
              border: `2px solid ${checked[item.id] ? C.sage : C.border}`,
              background: checked[item.id] ? C.sage : 'transparent',
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: 2,
              transition: 'all .15s',
            }}>
              {checked[item.id] && <span style={{ color: '#fff', fontSize: 13, fontWeight: 800, lineHeight: 1 }}>✓</span>}
            </div>

            {/* Content */}
            <div style={{ flex: 1 }}>
              <div style={{
                fontWeight: 700,
                color: checked[item.id] ? C.sage : C.dark,
                marginBottom: 5,
                fontSize: 15,
                textDecoration: checked[item.id] ? 'line-through' : 'none',
                textDecorationColor: C.sage,
              }}>
                {item.label}
              </div>
              <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.6 }}>{item.detail}</div>
              {item.official && (
                <a
                  href={item.official}
                  target="_blank"
                  rel="noreferrer"
                  onClick={e => e.stopPropagation()}
                  style={{ fontSize: 12, color: C.amber, fontWeight: 700, display: 'inline-block', marginTop: 6 }}
                >
                  Official DOLI source →
                </a>
              )}
            </div>
          </div>
        ))}

        {/* Done state */}
        {done === CHECKLIST_ITEMS.length && (
          <div style={{ ...card({ background: C.sageLight, border: `2px solid ${C.sage}`, textAlign: 'center', padding: 24, marginBottom: 20 }) }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>🎉</div>
            <div style={{ fontWeight: 700, color: C.sage, fontSize: 16, marginBottom: 4 }}>You're ready to apply!</div>
            <div style={{ fontSize: 13, color: C.muted }}>You've gathered everything you need. Go get that job.</div>
          </div>
        )}

        <button onClick={onPermit} style={{ ...btn(C.forest), width: '100%', marginTop: 8 }}>
          📄 How to Get a Work Permit →
        </button>
      </div>
    </div>
  )
}

// ── Work Permit Guide ─────────────────────────────────────────
export function WorkPermitGuide({ onBack }) {
  const steps = [
    {
      n: 1,
      title: 'Get the blank form from your school',
      body: "Visit your school's guidance office and ask for the 'Employment Certificate' form — that's the official name for the work permit. It's free. If your school is closed, ask DOLI directly.",
    },
    {
      n: 2,
      title: 'Have your employer fill out their section',
      body: "Before you submit anything, the employer must complete their section: job title, hours, duties, and their contact info. Bring the blank form to your interview or first meeting.",
    },
    {
      n: 3,
      title: 'Get your parent or guardian to sign',
      body: 'A parent or legal guardian must sign the parental consent section of the form. No signature = no permit. Make sure they have time to review what the job involves.',
    },
    {
      n: 4,
      title: 'Submit the completed form to your school',
      body: "Return the signed, completed form to your school principal or their designee. They review it and issue the official Employment Certificate. This usually takes 1–2 school days.",
    },
    {
      n: 5,
      title: "Give the original to your employer; keep a copy",
      body: 'Your employer is legally required to keep the original work permit on file at the worksite. Make a copy for yourself. You need this before your first day — not after.',
    },
  ]

  const faqs = [
    ["What if I'm homeschooled?", 'Contact the Virginia Department of Labor and Industry (DOLI) directly. They can issue work permits for minors who are not enrolled in a traditional school.'],
    ['Does this expire?', 'Work permits are typically valid for the duration of that specific job. If you change employers, you usually need a new one.'],
    ['What if my employer skips the work permit?', 'That puts the employer at legal risk, not you. But you should still get one — it protects you too.'],
  ]

  return (
    <div style={{ padding: '32px 0 60px' }}>
      <div style={{ ...container, maxWidth: 680 }}>
        <button onClick={onBack}
          style={{ ...btn('transparent', C.muted), border: 'none', padding: '0 0 20px', fontSize: 14 }}>
          ← Back to Checklist
        </button>

        <h1 style={{ ...serif, fontSize: 30, fontWeight: 800, color: C.forest, margin: '0 0 8px' }}>
          How to Get a Work Permit
        </h1>
        <p style={{ color: C.muted, marginBottom: 36, fontSize: 15 }}>
          Every Virginia teen under 18 needs one before starting any job. Here's the exact process.
        </p>

        {/* Steps */}
        {steps.map(step => (
          <div key={step.n} style={{ display: 'flex', gap: 20, marginBottom: 20 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 99,
              background: C.forest, color: C.white,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 800, fontSize: 16, flexShrink: 0, marginTop: 4,
              ...serif,
            }}>
              {step.n}
            </div>
            <div style={{ ...card({ flex: 1, padding: '16px 20px' }) }}>
              <div style={{ fontWeight: 700, color: C.dark, marginBottom: 6, fontSize: 15 }}>{step.title}</div>
              <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.7 }}>{step.body}</div>
            </div>
          </div>
        ))}

        {/* FAQs */}
        <div style={{ marginTop: 32, marginBottom: 24 }}>
          <h2 style={{ ...serif, fontSize: 20, color: C.forest, marginBottom: 16 }}>Common Questions</h2>
          {faqs.map(([q, a]) => (
            <div key={q} style={{ ...card({ marginBottom: 12 }) }}>
              <div style={{ fontWeight: 700, color: C.dark, marginBottom: 6, fontSize: 14 }}>{q}</div>
              <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.6 }}>{a}</div>
            </div>
          ))}
        </div>

        <a
          href="https://www.doli.virginia.gov/labor-law/employment-of-minors/"
          target="_blank"
          rel="noreferrer"
          style={{ ...btn(C.amber, C.dark), display: 'inline-block', textDecoration: 'none', fontSize: 14 }}
        >
          Official DOLI Work Permit Resource →
        </a>
      </div>
    </div>
  )
}
