import React, { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light')

  // Load theme from localStorage on component mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('medicalStoreTheme') || 'light'
    setTheme(savedTheme)
    document.documentElement.setAttribute('data-theme', savedTheme)
  }, [])

  // Save theme to localStorage whenever theme changes
  useEffect(() => {
    localStorage.setItem('medicalStoreTheme', theme)
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    const themes = ['light', 'dark', 'blue', 'green', 'purple']
    const currentIndex = themes.indexOf(theme)
    const nextIndex = (currentIndex + 1) % themes.length
    setTheme(themes[nextIndex])
  }

  const setThemeMode = (mode) => {
    setTheme(mode)
  }

  const value = {
    theme,
    toggleTheme,
    setThemeMode
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}