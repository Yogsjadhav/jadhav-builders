import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await login(form.email, form.password)
      navigate('/admin/dashboard', { replace: true })
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0B132B 0%, #1a2a5e 50%, #0B132B 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, position: 'relative', overflow: 'hidden' }}>
      {/* Background elements */}
      <div style={{ position: 'absolute', top: '10%', right: '10%', width: 300, height: 300, borderRadius: '50%', background: 'rgba(212,175,55,0.05)', border: '1px solid rgba(212,175,55,0.1)' }} />
      <div style={{ position: 'absolute', bottom: '10%', left: '5%', width: 200, height: 200, borderRadius: '50%', background: 'rgba(212,175,55,0.03)', border: '1px solid rgba(212,175,55,0.08)' }} />

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        style={{ width: '100%', maxWidth: 420, position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <div style={{ fontFamily: 'Playfair Display', fontSize: '1.8rem', fontWeight: 800, color: 'white' }}>
              Jadhav <span style={{ color: '#D4AF37' }}>Builders</span>
            </div>
          </Link>
          <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', letterSpacing: '2px', marginTop: 4 }}>ADMIN PORTAL</div>
        </div>

        <div style={{ background: 'white', borderRadius: 24, padding: '40px 36px', boxShadow: '0 30px 80px rgba(0,0,0,0.4)' }}>
          <h2 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 6 }}>Welcome Back</h2>
          <p style={{ color: '#6c757d', fontSize: '0.9rem', marginBottom: 28 }}>Sign in to your admin account</p>

          {error && (
            <div style={{ background: '#fff5f5', border: '1px solid #ffcccc', borderRadius: 10, padding: '12px 16px', marginBottom: 20, color: '#dc3545', fontSize: '0.88rem' }}>
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="luxury-form">
            <div className="mb-4">
              <label>Email Address</label>
              <div className="position-relative">
                <FiMail style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#6c757d' }} />
                <input className="form-control" type="email" style={{ paddingLeft: 42 }}
                  placeholder="admin@jadhavbuilders.com"
                  value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
              </div>
            </div>

            <div className="mb-4">
              <label>Password</label>
              <div className="position-relative">
                <FiLock style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#6c757d' }} />
                <input className="form-control" type={showPass ? 'text' : 'password'} style={{ paddingLeft: 42, paddingRight: 42 }}
                  placeholder="Enter your password"
                  value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#6c757d' }}>
                  {showPass ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              style={{ width: '100%', padding: '14px', background: 'linear-gradient(135deg, #D4AF37, #f0d070)', color: '#0B132B', border: 'none', borderRadius: 12, fontWeight: 700, fontSize: '1rem', cursor: loading ? 'not-allowed' : 'pointer', transition: 'all 0.3s' }}
              onMouseEnter={e => !loading && (e.target.style.transform = 'translateY(-2px)')}
              onMouseLeave={e => (e.target.style.transform = 'translateY(0)')}>
              {loading ? 'Signing In...' : 'Sign In to Dashboard'}
            </button>
          </form>

          <div className="text-center mt-4">
            <span style={{ color: '#6c757d', fontSize: '0.85rem' }}>Don't have an account? </span>
            <Link to="/register" style={{ color: '#D4AF37', fontSize: '0.85rem', textDecoration: 'none', fontWeight: 600 }}>Register Now</Link>
          </div>

          <div className="text-center mt-3">
            <Link to="/" style={{ color: '#6c757d', fontSize: '0.85rem', textDecoration: 'none' }}>← Back to Website</Link>
          </div>

          <div style={{ marginTop: 24, padding: 16, background: '#f8f9fa', borderRadius: 12, fontSize: '0.8rem', color: '#6c757d', textAlign: 'center' }}>
            <strong>Demo Credentials:</strong><br />
            admin@jadhavbuilders.com | Admin@123
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Login
