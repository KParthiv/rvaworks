import { C, btn, container, serif } from '../constants'

export default function Header({ mode, setMode }) {
  return (
    <header style={{ background: C.forest, color: C.white, padding: '14px 0', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 12px #0003' }}>
      <div style={{ ...container, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <div>
          <span style={{ ...serif, fontSize: 22, fontWeight: 800, letterSpacing: -0.5 }}>
            RVA<span style={{ color: C.amber }}>Works</span>
          </span>
          <div style={{ fontSize: 11, color: '#ffffff70', marginTop: 1, letterSpacing: 0.5 }}>
            RICHMOND YOUTH EMPLOYMENT
          </div>
        </div>

        {/* Mode toggle */}
        <div style={{ display: 'flex', background: '#ffffff14', borderRadius: 10, padding: 4, gap: 4 }}>
          {[
            { key: 'teen', label: "I'm a Teen", emoji: '🎒' },
            { key: 'employer', label: "I'm an Employer", emoji: '💼' },
          ].map(({ key, label, emoji }) => (
            <button
              key={key}
              onClick={() => setMode(key)}
              style={{
                ...btn(mode === key ? C.amber : 'transparent', mode === key ? C.dark : C.white),
                padding: '8px 18px',
                fontSize: 13,
                borderRadius: 7,
                fontWeight: mode === key ? 700 : 600,
              }}
            >
              {emoji} {label}
            </button>
          ))}
        </div>

      </div>
    </header>
  )
}
