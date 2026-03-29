import { useState } from 'react'
import { C, btn, card, container, serif } from '../../constants'

const SCRIPTS = [
  {
    id: 1,
    situation: 'Calling about a job posting',
    script: `"Hi, my name is [your name]. I'm [age] years old and a student at [school].
I saw you're hiring and I'm very interested. I'm reliable, available on [days],
and I'm a quick learner. Could I come in to meet you or fill out an application?
I should let you know I'll need a work permit — Virginia requires one for anyone
under 18, and I can get it processed within 24 hours once I have a written offer
from you."`,
    tip: 'Mention the permit upfront so it does not surprise them later. Most employers appreciate the honesty.',
  },
  {
    id: 2,
    situation: 'Employer says "get your permit first"',
    script: `"I completely understand — and I want to make this easy for you.
Virginia's process actually works the other way: I need a written offer or
an Intent to Employ form from you first, then DOLI approves my permit within
24 hours. It's free for you and takes about 5 minutes to fill out your section.
Would you be open to doing that so we can move forward?"`,
    tip: 'This is the most important script. Print it out and bring it to interviews.',
  },
  {
    id: 3,
    situation: 'Following up after an interview',
    script: `"Thank you so much for meeting with me. I really enjoyed learning
about the role. I wanted to follow up — if you're interested in hiring me,
I can have my work permit ready within one business day of receiving your
Intent to Employ form. I've already talked to my parent and they're ready
to sign. Is there anything else you need from me?"`,
    tip: 'Following up within 24 hours of an interview doubles your chance of getting the job.',
  },
  {
    id: 4,
    situation: 'Emailing a job application',
    script: `Subject: Job Application — [Your Name], Age [Age]

Hi [Manager name or "Hiring Manager"],

I am applying for the [job title] position. I am [age] years old,
a student at [school], and available [days/hours].

I am a quick learner, reliable, and excited to gain my first work experience
with your team. I should mention that as a minor in Virginia, I will need a
work permit — the process is fast (24-hour approval) and requires a brief
form from you. I am happy to walk you through it.

Thank you for your consideration.
[Your name]
[Your phone number]`,
    tip: 'Keep it short. Employers read the first 3 sentences — make them count.',
  },
  {
    id: 5,
    situation: 'Asking a family friend or neighbor',
    script: `"Hey [name], I'm looking for my first job this summer.
I know you work at [place] — do you know if they ever hire people my age?
I'm 14/15, I have my parents' support, and I just need someone willing
to give me a shot. Even a few hours a week would mean a lot.
Would you be willing to put in a good word or introduce me to your manager?"`,
    tip: 'Most first jobs come through people you already know. Do not underestimate this.',
  },
]

const PERMIT_STEPS = [
  {
    n: 1,
    title: 'Get a firm offer or Intent to Employ form',
    body: 'Before anything else, you need an employer to commit. Use the scripts above to ask. The employer fills out their section of the work permit form — it takes about 5 minutes. This is the hardest step and the whole point of this kit.',
    link: null,
    linkLabel: null,
  },
  {
    n: 2,
    title: 'Register in the DOLI VAeECS portal',
    body: 'Go to the Virginia Electronic Employment Certificate System. Create a youth account and fill in your section: your name, school, address, and the job details. Do NOT submit yet — you need your parent signature first.',
    link: 'https://selfserviceportal.doli.virginia.gov/LaborLaw/ChildLaborPermits/',
    linkLabel: 'Open DOLI VAeECS Portal →',
  },
  {
    n: 3,
    title: 'Get your parent or guardian to sign',
    body: 'A parent or legal guardian must sign the parental consent section. If using the electronic portal, they sign online. If using the paper form, their signature must be notarized. The electronic portal is faster and free — use it if you can.',
    link: 'https://www.doli.virginia.gov/wp-content/uploads/2018/05/Permission-To-Employ-Form-with-Instructions.pdf',
    linkLabel: 'Download paper form (if needed) →',
  },
  {
    n: 4,
    title: 'Submit — DOLI reviews within 24 hours',
    body: 'Once all three parties have completed their sections (you, your employer, and your parent), submit through the portal. DOLI typically approves within one business day. You will receive the official Employment Certificate by email.',
    link: 'https://doli.virginia.gov/programs/labor-law/youth-employment/',
    linkLabel: 'DOLI Youth Employment info →',
  },
  {
    n: 5,
    title: 'Give the original to your employer — keep a copy',
    body: 'Your employer is legally required to keep the original Employment Certificate on file at the worksite before your first day. Email yourself a copy. You cannot legally start work without this step completed.',
    link: null,
    linkLabel: null,
  },
]

export function PermitKit({ onBack }) {
  const [activeScript, setActiveScript] = useState(null)
  const [copiedId, setCopiedId] = useState(null)

  const copyScript = (id, text) => {
    navigator.clipboard.writeText(text.replace(/\n/g, ' ').trim())
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div style={{ padding: '32px 0 80px' }}>
      <div style={{ ...container, maxWidth: 760 }}>

        <button onClick={onBack}
          style={{ ...btn('transparent', C.muted), border: 'none', padding: '0 0 20px', fontSize: 14 }}>
          ← Back to Jobs
        </button>

        {/* Header */}
        <div style={{ ...card({ background: C.forest, border: 'none', padding: '28px 32px', marginBottom: 28 }) }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.amber, letterSpacing: 1, marginBottom: 8 }}>
            AGES 14–15 ONLY
          </div>
          <h1 style={{ ...serif, fontSize: 28, fontWeight: 800, color: C.white, margin: '0 0 12px', lineHeight: 1.2 }}>
            First Job Permit Kit
          </h1>
          <p style={{ color: '#ffffff99', fontSize: 14, margin: 0, lineHeight: 1.7 }}>
            In Virginia, you need a firm job offer before you can get a work permit —
            but many employers say "get your permit first." This kit breaks that deadlock
            with scripts, step-by-step instructions, and direct links to the official DOLI portal.
          </p>
        </div>

        {/* Catch-22 explainer */}
        <div style={{ ...card({ background: C.amberLight, border: `1px solid ${C.amber}50`, padding: '18px 22px', marginBottom: 28 }) }}>
          <div style={{ fontWeight: 700, color: C.dark, marginBottom: 8, fontSize: 14 }}>
            ⚠ The catch-22 you need to know
          </div>
          <p style={{ fontSize: 13, color: C.muted, margin: '0 0 8px', lineHeight: 1.7 }}>
            Virginia law (DOLI) requires 14–15 year olds to have a <strong>firm job offer</strong> before
            applying for an Employment Certificate (work permit). But many employers
            will tell you to "get your permit first."
          </p>
          <p style={{ fontSize: 13, color: C.muted, margin: 0, lineHeight: 1.7 }}>
            <strong>Both are wrong about the order.</strong> The correct process is:
            get the offer → get the permit (24-hour approval) → start work.
            The scripts below help you explain this to employers.
          </p>
        </div>

        {/* Scripts section */}
        <h2 style={{ ...serif, fontSize: 22, color: C.forest, margin: '0 0 6px' }}>
          5 Scripts to Get the Offer
        </h2>
        <p style={{ color: C.muted, fontSize: 13, marginBottom: 20 }}>
          Tap any script to expand it. Use the copy button to paste it into a text or email.
        </p>

        {SCRIPTS.map(s => (
          <div key={s.id} style={{ marginBottom: 10 }}>
            <button
              onClick={() => setActiveScript(activeScript === s.id ? null : s.id)}
              style={{
                ...card({ padding: '14px 18px' }),
                width: '100%', textAlign: 'left', cursor: 'pointer',
                border: activeScript === s.id ? `2px solid ${C.amber}` : `1px solid ${C.border}`,
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: C.amber, letterSpacing: 0.5, marginBottom: 3 }}>
                  SCRIPT {s.id}
                </div>
                <div style={{ fontWeight: 700, color: C.dark, fontSize: 14 }}>{s.situation}</div>
              </div>
              <span style={{ color: C.muted, fontSize: 18, marginLeft: 12 }}>
                {activeScript === s.id ? '−' : '+'}
              </span>
            </button>

            {activeScript === s.id && (
              <div style={{ ...card({ background: '#FFFDF8', border: `1px solid ${C.amber}40`, borderTop: 'none', borderRadius: '0 0 12px 12px', padding: '16px 20px' }) }}>
                <pre style={{
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontSize: 13, color: C.dark, lineHeight: 1.8,
                  whiteSpace: 'pre-wrap', margin: '0 0 12px',
                  background: C.bg, padding: '14px 16px', borderRadius: 8,
                }}>
                  {s.script}
                </pre>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                  <div style={{ fontSize: 12, color: C.sage, fontWeight: 600, flex: 1 }}>
                    💡 {s.tip}
                  </div>
                  <button
                    onClick={() => copyScript(s.id, s.script)}
                    style={{ ...btn(copiedId === s.id ? C.sage : C.amber, C.dark), fontSize: 12, padding: '7px 16px', flexShrink: 0 }}
                  >
                    {copiedId === s.id ? '✓ Copied' : 'Copy script'}
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Permit steps */}
        <h2 style={{ ...serif, fontSize: 22, color: C.forest, margin: '32px 0 6px' }}>
          Step-by-Step: Get Your Work Permit
        </h2>
        <p style={{ color: C.muted, fontSize: 13, marginBottom: 24 }}>
          Once you have the offer, here is the exact process. DOLI approves within 24 hours.
        </p>

        {PERMIT_STEPS.map((step, i) => (
          <div key={step.n} style={{ display: 'flex', gap: 18, marginBottom: 16 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 99,
              background: i === 0 ? C.amber : C.forest,
              color: C.white, display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontWeight: 800, fontSize: 16,
              flexShrink: 0, marginTop: 2, ...serif,
            }}>
              {step.n}
            </div>
            <div style={{ ...card({ flex: 1, padding: '16px 20px' }) }}>
              <div style={{ fontWeight: 700, color: C.dark, marginBottom: 6, fontSize: 15 }}>
                {step.title}
              </div>
              <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.7, marginBottom: step.link ? 12 : 0 }}>
                {step.body}
              </div>
              {step.link && (
                <a href={step.link} target="_blank" rel="noreferrer"
                  style={{ ...btn(C.forest, C.white), fontSize: 12, padding: '7px 16px', display: 'inline-block', textDecoration: 'none' }}>
                  {step.linkLabel}
                </a>
              )}
            </div>
          </div>
        ))}

        {/* Hours rules */}
        <div style={{ ...card({ background: C.rustLight, border: `1px solid ${C.rust}40`, padding: '18px 22px', marginTop: 28, marginBottom: 20 }) }}>
          <div style={{ fontWeight: 700, color: C.rust, marginBottom: 12, fontSize: 14 }}>
            ⏰ Hour rules for 14–15 year olds (Virginia law)
          </div>
          {[
            ['School days',       'Max 3 hours per day · not before 7am or after 7pm'],
            ['School weeks',      'Max 18 hours per week · cannot work during school hours'],
            ['Non-school days',   'Max 8 hours per day'],
            ['Non-school weeks',  'Max 40 hours per week'],
            ['Summer evenings',   'Can work until 9pm between June 1 and Labor Day'],
          ].map(([label, rule]) => (
            <div key={label} style={{ display: 'flex', gap: 12, marginBottom: 8, fontSize: 13 }}>
              <span style={{ color: C.rust, fontWeight: 700, minWidth: 130, flexShrink: 0 }}>{label}</span>
              <span style={{ color: C.muted }}>{rule}</span>
            </div>
          ))}
          <a href="https://doli.virginia.gov/programs/labor-law/youth-employment/"
            target="_blank" rel="noreferrer"
            style={{ fontSize: 12, color: C.rust, fontWeight: 700, display: 'inline-block', marginTop: 8 }}>
            Full DOLI rules →
          </a>
        </div>

        {/* Contact */}
        <div style={{ ...card({ padding: '16px 20px' }) }}>
          <div style={{ fontWeight: 700, color: C.dark, marginBottom: 8, fontSize: 14 }}>
            Questions? Contact DOLI directly
          </div>
          <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.7 }}>
            Virginia Department of Labor and Industry — Child Labor Division<br />
            1570 Parham Road, Richmond, VA 23228<br />
            Phone: (804) 371-3104 ext. 241<br />
            <a href="https://doli.virginia.gov/programs/labor-law/youth-employment/"
              target="_blank" rel="noreferrer"
              style={{ color: C.amber, fontWeight: 700 }}>
              doli.virginia.gov/programs/labor-law/youth-employment/ →
            </a>
          </div>
        </div>

      </div>
    </div>
  )
}
