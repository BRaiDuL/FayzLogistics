"use client"

import { createContext, useContext, useState, useEffect } from "react"
import { useTranslation } from "react-i18next"

const AuthContext = createContext()

// Admin credentials - change these for production
const ADMIN_CREDENTIALS = {
  username: "admin",
  password: "admin123",
  name: "Administrator",
}

// Session duration (24 hours)
const SESSION_DURATION = 24 * 60 * 60 * 1000

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const { t } = useTranslation()

  // Check for existing session on mount
  useEffect(() => {
    checkExistingSession()
  }, [])

  const checkExistingSession = () => {
    try {
      const sessionData = localStorage.getItem("adminSession")
      if (sessionData) {
        const { user, timestamp } = JSON.parse(sessionData)
        const now = Date.now()

        // Check if session is still valid
        if (now - timestamp < SESSION_DURATION) {
          setIsAuthenticated(true)
          setUser(user)
        } else {
          // Session expired, clear it
          localStorage.removeItem("adminSession")
        }
      }
    } catch (error) {
      console.error("Error checking session:", error)
      localStorage.removeItem("adminSession")
    } finally {
      setLoading(false)
    }
  }

  const login = (username, password) => {
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      const userData = {
        username: ADMIN_CREDENTIALS.username,
        name: ADMIN_CREDENTIALS.name,
      }

      // Save session to localStorage
      const sessionData = {
        user: userData,
        timestamp: Date.now(),
      }

      localStorage.setItem("adminSession", JSON.stringify(sessionData))

      setIsAuthenticated(true)
      setUser(userData)

      return { success: true }
    } else {
      return {
        success: false,
        error: t("auth.invalidCredentials"),
      }
    }
  }

  const logout = () => {
    localStorage.removeItem("adminSession")
    setIsAuthenticated(false)
    setUser(null)
  }

  const value = {
    isAuthenticated,
    user,
    loading,
    login,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
