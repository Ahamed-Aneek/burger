import { useContext, useState } from 'react'
import { Context } from '../App'
import { loginUser, registerUser } from '../services/authService'

export default function Login() {
  const { state, dispatch } = useContext(Context)
  const [mode, setMode] = useState('login')
  const [userName, setUserName] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState(null)

  const isRegister = mode === 'register'

  const handleBackHome = () => {
    window.location.hash = ''
    dispatch({ type: 'set_page', payload: 'home' })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus(null)

    const trimmedName = userName.trim()
    if (!trimmedName || !password) {
      setStatus({ type: 'error', message: 'Please enter both username and password.' })
      return
    }

    setIsSubmitting(true)
    try {
      const data = isRegister
        ? await registerUser({ user_name: trimmedName, password })
        : await loginUser({ user_name: trimmedName, password })

      localStorage.setItem('sarab_user', JSON.stringify(data.user))
      dispatch({ type: 'set_user', payload: data.user })
      setStatus({
        type: 'success',
        message: isRegister
          ? `Welcome, ${data.user.user_name}! Your account has been created.`
          : `Welcome back, ${data.user.user_name}!`,
      })
      setPassword('')
      window.location.hash = ''
      dispatch({ type: 'set_page', payload: 'home' })
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Authentication failed. Please try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('sarab_user')
    dispatch({ type: 'set_user', payload: null })
    setStatus({ type: 'success', message: 'You have been signed out.' })
  }

  return (
    <section
      id="login"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--cream, #fdf8f2)',
        padding: '48px 16px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '440px',
          background: '#fff',
          borderRadius: '20px',
          padding: '28px 22px',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.08)',
        }}
      >
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
          <div className="blogo">
            <div className="bico"><i className="fas fa-utensils"></i></div>
            <div>
              <div className="bname">Sar<span>ab</span></div>
              <div className="bsub">Fast Food &amp; Restaurant</div>
            </div>
          </div>
          <button
            type="button"
            onClick={handleBackHome}
            className="btn btn-sm btn-outline-secondary"
            style={{ borderRadius: '999px', fontWeight: 600 }}
          >
            <i className="fas fa-arrow-left me-1" aria-hidden="true"></i>
            Home
          </button>
        </div>

        <h2 style={{ fontSize: '1.65rem', fontWeight: 700, marginBottom: '6px' }}>
          {isRegister ? 'Create Account' : 'Sign In'}
        </h2>
        <p style={{ color: 'var(--muted, #6c757d)', fontSize: '0.92rem', marginBottom: '22px' }}>
          {isRegister
            ? 'Register a new account to save your Sarab profile.'
            : 'Sign in with your Sarab account credentials.'}
        </p>

        {state.user ? (
          <div className="text-center py-3">
            <p className="mb-3" style={{ fontWeight: 600 }}>
              Signed in as <span style={{ color: 'var(--primary)' }}>{state.user.user_name}</span>
            </p>
            <div className="d-flex gap-2 justify-content-center">
              <button type="button" className="btn-red" onClick={handleBackHome}>
                Go to Menu
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary"
                style={{ borderRadius: '999px', padding: '10px 20px', fontWeight: 600 }}
                onClick={handleLogout}
              >
                Sign Out
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="flbl" htmlFor="login_user_name">Username *</label>
              <input
                id="login_user_name"
                name="user_name"
                type="text"
                className="fctrl"
                placeholder="Enter your username"
                maxLength={30}
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="flbl" htmlFor="login_password">Password *</label>
              <input
                id="login_password"
                name="password"
                type="password"
                className="fctrl"
                placeholder="Max 10 characters"
                maxLength={10}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              className="btn-red w-100 justify-content-center mt-2"
              type="submit"
              disabled={isSubmitting}
            >
              <i
                className={`fas ${isSubmitting ? 'fa-spinner fa-spin' : 'fa-sign-in-alt'}`}
                aria-hidden="true"
              ></i>
              {isSubmitting
                ? (isRegister ? 'Creating Account...' : 'Signing In...')
                : (isRegister ? 'Create Account' : 'Sign In')}
            </button>

            {status && (
              <div
                role="status"
                style={{
                  marginTop: '14px',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  textAlign: 'center',
                  background:
                    status.type === 'success' ? 'rgba(45, 106, 79, 0.1)' : 'rgba(214, 40, 40, 0.1)',
                  color: status.type === 'success' ? 'var(--green)' : 'var(--primary)',
                }}
              >
                {status.message}
              </div>
            )}

            <div className="text-center mt-4" style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>
              {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button
                type="button"
                onClick={() => {
                  setMode(isRegister ? 'login' : 'register')
                  setStatus(null)
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  color: 'var(--primary)',
                  fontWeight: 700,
                  textDecoration: 'underline',
                  cursor: 'pointer',
                }}
              >
                {isRegister ? 'Sign In' : 'Create Account'}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
