import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useTheme } from '../context/ThemeContext'
import './Header.css'

const Header = () => {
  const { user, logout } = useAuth()
  const { getCartItemsCount } = useCart()
  const { theme, toggleTheme } = useTheme()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
    setIsMenuOpen(false)
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <span className="logo-icon">🏥</span>
            <span className="logo-text">arogya medicare</span>
          </Link>

          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            <ul className="nav-list">
              <li>
                <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                  About
                </Link>
              </li>
              {user && (
                <li>
                  <Link to="/products" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                    Products
                  </Link>
                </li>
              )}
              {user && user.role === 'admin' && (
                <li>
                  <Link to="/admin" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                    Admin Dashboard
                  </Link>
                </li>
              )}
              <li>
                <Link to="/contact" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div className="header-actions">
            {user && (
              <div className="cart-icon">
                <span className="cart-symbol">🛒</span>
                {getCartItemsCount() > 0 && (
                  <span className="cart-count">{getCartItemsCount()}</span>
                )}
              </div>
            )}

            {/* Theme Toggle Button */}
            <button 
              className="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>

            <div className="auth-section">
              {user ? (
                <div className="user-menu">
                  <span className="user-name">Welcome, {user.name}</span>
                  <button onClick={handleLogout} className="btn btn-outline logout-btn">
                    Logout
                  </button>
                </div>
              ) : (
                <Link to="/login" className="btn btn-primary">
                  Login
                </Link>
              )}
            </div>

            <button 
              className="mobile-menu-btn"
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              <span className={`hamburger ${isMenuOpen ? 'hamburger-open' : ''}`}></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header