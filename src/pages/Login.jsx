import React, { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { user, login } = useAuth()
  const navigate = useNavigate()

  // Redirect if already logged in
  if (user) {
    return <Navigate to="/" replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await login(email, password)
      navigate('/products')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const fillDemoCredentials = (type) => {
    if (type === 'admin') {
      setEmail('admin@arogyamedicare.com')
      setPassword('admin123')
    } else {
      setEmail('user@arogyamedicare.com')
      setPassword('user123')
    }
  }

  return (
    <div className="section">
      <div className="container">
        <div className="login-container">
          <h1 className="login-title">Welcome Back</h1>
          
          <div className="demo-credentials">
            <h4>Demo Credentials:</h4>
            <p><strong>Admin:</strong> admin@arogyamedicare.com / admin123 
              <button 
                type="button" 
                onClick={() => fillDemoCredentials('admin')}
                className="btn btn-outline"
                style={{marginLeft: '10px', padding: '4px 8px', fontSize: '0.8rem'}}
              >
                Use
              </button>
            </p>
            <p><strong>User:</strong> user@arogyamedicare.com / user123
              <button 
                type="button" 
                onClick={() => fillDemoCredentials('user')}
                className="btn btn-outline"
                style={{marginLeft: '10px', padding: '4px 8px', fontSize: '0.8rem'}}
              >
                Use
              </button>
            </p>
          </div>

          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input
                type="email"
                id="email"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                type="password"
                id="password"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
              style={{ width: '100%' }}
            >
              {loading ? (
                <>
                  <div className="spinner" style={{ width: '20px', height: '20px', margin: '0 10px 0 0' }}></div>
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="mt-4 text-center">
            <p className="text-secondary">
              Don't have an account? Contact our pharmacy for registration.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login