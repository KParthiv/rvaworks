import { useState } from 'react'
import { C, btn, card, container, serif, input } from '../../constants'
import { loginEmployer, registerEmployer } from '../../api'

// ── Employer Auth (login / register) ─────────────────────────
export function EmployerAuth({ onAuth }) {
  const [tab, setTab] = useState('login')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Login state
  const [loginEmail, setLoginEmail]       = useState('')
  const [loginPassword, setLoginPassword] = useState('')

  // Register state
  const [regOrgName, setRegOrgName]         = useState('')
  const [regContactName, setRegContactName] = useState('')
  const [regEmail, setRegEmail]             = useState('')
  const [regPassword, setRegPassword]       = useState('')
  const [regConfirm, setRegConfirm]         = useState('')

  const handleLogin = async e => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { token, employer } = await loginEmployer({ email: loginEmail, password: loginPassword })
      localStorage.setItem('rvaworks_token', token)
      localStorage.setItem('rvaworks_employer', JSON.stringify(employer))
      onAuth(token, employer)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async e => {
    e.preventDefault()
    setError('')
    if (regPassword !== regConfirm) { setError('Passwords do not match.'); return }
    if (regPassword.length < 8)    { setError('Password must be at least 8 characters.'); return }
    setLoading(true)
    try {
      const { token, employer } = await registerEmployer({
        email: regEmail, orgName: regOrgName, contactName: regContactName, password: regPassword,
      })
      localStorage.setItem('rvaworks_token', token)
      localStorage.setItem('rvaworks_employer', JSON.stringify(employer))
      onAuth(token, employer)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const labelStyle = { fontSize: 12, fontWeight: 700, color: C.muted, display: 'block', marginBottom: 5, letterSpacing: 0.3 }
  const fieldStyle = { ...input({ marginBottom: 0 }), boxSizing: 'border-box' }

  return (
    <div style={{ padding: '48px 0 60px' }}>
      <div style={{ ...container, maxWidth: 480 }}>
        <h1 style={{ ...serif, fontSize: 30, fontWeight: 800, color: C.forest, margin: '0 0 8px' }}>
          Employer Portal
        </h1>
        <p style={{ color: C.muted, marginBottom: 28, fontSize: 15 }}>
          Post jobs, get Virginia youth law analysis, reach Richmond teens.
        </p>

        {/* Tab toggle */}
        <div style={{ display: 'flex', background: '#00000008', borderRadius: 10, padding: 4, gap: 4, marginBottom: 28, width: 'fit-content' }}>
          {[{ key: 'login', label: 'Sign In' }, { key: 'register', label: 'Create Account' }].map(({ key, label }) => (
            <button key={key}
              onClick={() => { setTab(key); setError('') }}
              style={{ ...btn(tab === key ? C.forest : 'transparent', tab === key ? C.white : C.muted), padding: '9px 22px', fontSize: 14, borderRadius: 7 }}
            >
              {label}
            </button>
          ))}
        </div>

        <div style={{ ...card() }}>
          {tab === 'login' ? (
            <form onSubmit={handleLogin}>
              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Email</label>
                <input type="email" required value={loginEmail} onChange={e => setLoginEmail(e.target.value)}
                  placeholder="you@yourorg.com" style={fieldStyle} />
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={labelStyle}>Password</label>
                <input type="password" required value={loginPassword} onChange={e => setLoginPassword(e.target.value)}
                  placeholder="Your password" style={fieldStyle} />
              </div>
              {error && <div style={{ color: C.rust, fontSize: 13, marginBottom: 14, fontWeight: 600 }}>{error}</div>}
              <button type="submit" disabled={loading}
                style={{ ...btn(loading ? C.muted : C.amber, C.dark), width: '100%', fontSize: 15, textAlign: 'center', opacity: loading ? 0.7 : 1 }}
              >
                {loading ? 'Signing in…' : 'Sign In →'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister}>
              <div style={{ marginBottom: 14 }}>
                <label style={labelStyle}>Organization Name</label>
                <input required value={regOrgName} onChange={e => setRegOrgName(e.target.value)}
                  placeholder="Your business or nonprofit" style={fieldStyle} />
              </div>
              <div style={{ marginBottom: 14 }}>
                <label style={labelStyle}>Your Name</label>
                <input required value={regContactName} onChange={e => setRegContactName(e.target.value)}
                  placeholder="First and last name" style={fieldStyle} />
              </div>
              <div style={{ marginBottom: 14 }}>
                <label style={labelStyle}>Work Email</label>
                <input type="email" required value={regEmail} onChange={e => setRegEmail(e.target.value)}
                  placeholder="you@yourorg.com" style={fieldStyle} />
              </div>
              <div style={{ marginBottom: 14 }}>
                <label style={labelStyle}>Password</label>
                <input type="password" required value={regPassword} onChange={e => setRegPassword(e.target.value)}
                  placeholder="At least 8 characters" style={fieldStyle} />
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={labelStyle}>Confirm Password</label>
                <input type="password" required value={regConfirm} onChange={e => setRegConfirm(e.target.value)}
                  placeholder="Repeat password" style={fieldStyle} />
              </div>
              {error && <div style={{ color: C.rust, fontSize: 13, marginBottom: 14, fontWeight: 600 }}>{error}</div>}
              <button type="submit" disabled={loading}
                style={{ ...btn(loading ? C.muted : C.forest, C.white), width: '100%', fontSize: 15, textAlign: 'center', opacity: loading ? 0.7 : 1 }}
              >
                {loading ? 'Creating account…' : 'Create Account →'}
              </button>
            </form>
          )}
        </div>

        <p style={{ fontSize: 12, color: C.muted, textAlign: 'center', marginTop: 20, lineHeight: 1.6 }}>
          Are you a teen looking for jobs? Use the <strong>I'm a Teen</strong> tab in the header above.
        </p>
      </div>
    </div>
  )
}

// ── Employer Top Bar ──────────────────────────────────────────
export function EmployerTopBar({ employer, onLogout }) {
  return (
    <div style={{ background: C.sageLight, borderBottom: `1px solid ${C.sage}30`, padding: '10px 0' }}>
      <div style={{ ...container, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 13, color: C.sage, fontWeight: 700 }}>
          ✓ Signed in as <strong>{employer?.orgName}</strong>
        </span>
        <button onClick={onLogout}
          style={{ ...btn('transparent', C.muted), border: `1px solid ${C.border}`, padding: '6px 14px', fontSize: 12 }}
        >
          Sign Out
        </button>
      </div>
    </div>
  )
}
