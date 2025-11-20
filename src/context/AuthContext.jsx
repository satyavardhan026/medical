import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Check if user is logged in on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('medicalStoreUser')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    // Simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Demo credentials
        if (email === 'admin@arogyamedicare.com' && password === 'admin123') {
          const userData = {
            id: 1,
            email: email,
            name: 'Admin User',
            role: 'admin'
          }
          setUser(userData)
          localStorage.setItem('medicalStoreUser', JSON.stringify(userData))
          resolve(userData)
        } else if (email === 'user@arogyamedicare.com' && password === 'user123') {
          const userData = {
            id: 2,
            email: email,
            name: 'Regular User',
            role: 'user'
          }
          setUser(userData)
          localStorage.setItem('medicalStoreUser', JSON.stringify(userData))
          resolve(userData)
        } else {
          reject(new Error('Invalid credentials'))
        }
      }, 1000)
    })
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('medicalStoreUser')
  }

  const value = {
    user,
    login,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}