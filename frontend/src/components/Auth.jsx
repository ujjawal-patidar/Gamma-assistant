import { useState } from 'react'

const API_BASE = 'http://127.0.0.1:8000'

// Import logo image
import logo from '../image/logo.jpeg'

// Gamma Logo Component
const GammaLogo = () => (
  <img 
    src={logo} 
    alt="Gamma Logo" 
    style={{
      width: '48px',
      height: '48px',
      borderRadius: '8px',
      objectFit: 'cover'
    }}
  />
)

function Auth({ onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const clearMessages = () => { setError(''); setSuccess('') }

  const handleSubmit = async (e) => {
    e.preventDefault()
    clearMessages()
    if (!username || !password) { setError('Please enter username and password'); return }
    setIsLoading(true)
    try {
      const endpoint = isLogin ? 'login' : 'signup'
      const response = await fetch(
        `${API_BASE}/${endpoint}?username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`,
        { method: 'POST' }
      )
      const data = await response.json()
      if (!response.ok) {
        setError(data.detail || (isLogin ? 'Invalid credentials' : 'Username already exists'))
        setIsLoading(false)
        return
      }
      if (!isLogin) {
        setSuccess('Account created! Signing you in...')
        setTimeout(() => { setIsLogin(true); clearMessages(); setUsername(''); setPassword('') }, 1500)
      } else {
        onAuthSuccess(data.token, username, data.role)
      }
    } catch (err) {
      setError('Connection error: ' + err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const toggleMode = () => { setIsLogin(!isLogin); clearMessages(); setUsername(''); setPassword('') }

  return (
    <div style={styles.root}>
      {/* Background grid */}
      <div style={styles.gridOverlay} />
      {/* Glow blob */}
      <div style={styles.glow} />

      <div style={styles.card}>
        {/* Logo + Brand */}
        <div style={styles.brandRow}>
          <GammaLogo />
          <div>
            <div style={styles.brandName}>Gamma</div>
            <div style={styles.brandSub}>AI Assistant by GammaEdge</div>
          </div>
        </div>

        <div style={styles.divider} />

        <h2 style={styles.heading}>{isLogin ? 'Welcome back' : 'Create account'}</h2>
        <p style={styles.subheading}>
          {isLogin ? 'Sign in to access your knowledge base' : 'Join the knowledge network today'}
        </p>

        {error && (
          <div style={styles.alertError}>
            <span style={styles.alertIcon}>⚠</span> {error}
          </div>
        )}
        {success && (
          <div style={styles.alertSuccess}>
            <span style={styles.alertIcon}>✓</span> {success}
          </div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={e => setUsername(e.target.value)}
              autoComplete="username"
              style={styles.input}
              onFocus={e => Object.assign(e.target.style, styles.inputFocus)}
              onBlur={e => Object.assign(e.target.style, styles.input)}
            />
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoComplete="current-password"
              style={styles.input}
              onFocus={e => Object.assign(e.target.style, styles.inputFocus)}
              onBlur={e => Object.assign(e.target.style, styles.input)}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            style={isLoading ? { ...styles.submitBtn, ...styles.submitBtnDisabled } : styles.submitBtn}
            onMouseEnter={e => !isLoading && Object.assign(e.target.style, styles.submitBtnHover)}
            onMouseLeave={e => Object.assign(e.target.style, styles.submitBtn)}
          >
            {isLoading ? (
              <span style={styles.btnContent}>
                <span style={styles.spinner} /> Processing...
              </span>
            ) : (
              <span style={styles.btnContent}>
                {isLogin ? 'Sign In' : 'Create Account'}
              </span>
            )}
          </button>
        </form>

        <div style={styles.toggleRow}>
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <span style={styles.toggleLink} onClick={toggleMode}>
            {isLogin ? 'Sign up' : 'Sign in'}
          </span>
        </div>
      </div>
    </div>
  )
}

const styles = {
  root: {
    minHeight: '100vh',
    background: '#0A0A0A',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
  },
  gridOverlay: {
    position: 'absolute',
    inset: 0,
    backgroundImage: `
      linear-gradient(rgba(255,107,0,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,107,0,0.04) 1px, transparent 1px)
    `,
    backgroundSize: '40px 40px',
    pointerEvents: 'none',
  },
  glow: {
    position: 'absolute',
    width: '500px',
    height: '500px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(255,107,0,0.12) 0%, transparent 70%)',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    pointerEvents: 'none',
  },
  card: {
    position: 'relative',
    zIndex: 1,
    background: '#111111',
    border: '1px solid rgba(255,107,0,0.2)',
    borderRadius: '20px',
    padding: '40px',
    width: '100%',
    maxWidth: '420px',
    boxShadow: '0 0 60px rgba(255,107,0,0.08), 0 24px 48px rgba(0,0,0,0.6)',
  },
  brandRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    marginBottom: '24px',
  },
  brandName: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: '-0.5px',
    lineHeight: 1,
  },
  brandSub: {
    fontSize: '11px',
    color: '#FF6B00',
    fontWeight: '500',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    marginTop: '3px',
  },
  divider: {
    height: '1px',
    background: 'linear-gradient(90deg, rgba(255,107,0,0.4), transparent)',
    marginBottom: '28px',
  },
  heading: {
    fontSize: '22px',
    fontWeight: '700',
    color: '#FFFFFF',
    margin: '0 0 6px 0',
    letterSpacing: '-0.4px',
  },
  subheading: {
    fontSize: '13px',
    color: '#666',
    margin: '0 0 24px 0',
  },
  alertError: {
    background: 'rgba(239,68,68,0.1)',
    border: '1px solid rgba(239,68,68,0.3)',
    borderRadius: '10px',
    padding: '10px 14px',
    color: '#FCA5A5',
    fontSize: '13px',
    marginBottom: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  alertSuccess: {
    background: 'rgba(34,197,94,0.1)',
    border: '1px solid rgba(34,197,94,0.3)',
    borderRadius: '10px',
    padding: '10px 14px',
    color: '#86EFAC',
    fontSize: '13px',
    marginBottom: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  alertIcon: { fontSize: '14px' },
  form: { display: 'flex', flexDirection: 'column', gap: '16px' },
  fieldGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { fontSize: '12px', fontWeight: '600', color: '#999', letterSpacing: '0.05em', textTransform: 'uppercase' },
  input: {
    background: '#1A1A1A',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '10px',
    padding: '12px 16px',
    color: '#FFFFFF',
    fontSize: '14px',
    outline: 'none',
    transition: 'all 0.2s',
    width: '100%',
    boxSizing: 'border-box',
  },
  inputFocus: {
    background: '#1A1A1A',
    border: '1px solid rgba(255,107,0,0.5)',
    borderRadius: '10px',
    padding: '12px 16px',
    color: '#FFFFFF',
    fontSize: '14px',
    outline: 'none',
    transition: 'all 0.2s',
    width: '100%',
    boxSizing: 'border-box',
    boxShadow: '0 0 0 3px rgba(255,107,0,0.1)',
  },
  submitBtn: {
    marginTop: '8px',
    background: 'linear-gradient(135deg, #FF6B00, #FF8C00)',
    border: 'none',
    borderRadius: '10px',
    padding: '13px',
    color: '#FFFFFF',
    fontSize: '14px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.2s',
    letterSpacing: '0.02em',
  },
  submitBtnHover: {
    marginTop: '8px',
    background: 'linear-gradient(135deg, #FF7A00, #FF9500)',
    border: 'none',
    borderRadius: '10px',
    padding: '13px',
    color: '#FFFFFF',
    fontSize: '14px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.2s',
    letterSpacing: '0.02em',
    transform: 'translateY(-1px)',
    boxShadow: '0 8px 20px rgba(255,107,0,0.3)',
  },
  submitBtnDisabled: {
    opacity: 0.6,
    cursor: 'not-allowed',
    transform: 'none',
  },
  btnContent: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' },
  spinner: {
    width: '14px',
    height: '14px',
    border: '2px solid rgba(255,255,255,0.3)',
    borderTopColor: '#fff',
    borderRadius: '50%',
    display: 'inline-block',
    animation: 'spin 0.7s linear infinite',
  },
  toggleRow: {
    marginTop: '24px',
    textAlign: 'center',
    fontSize: '13px',
    color: '#666',
  },
  toggleLink: {
    color: '#FF6B00',
    cursor: 'pointer',
    fontWeight: '600',
    marginLeft: '4px',
    textDecoration: 'underline',
    textUnderlineOffset: '2px',
  },
}

export default Auth