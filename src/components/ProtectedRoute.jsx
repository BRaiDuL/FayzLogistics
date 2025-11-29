"use client"

import { useAuth } from "../contexts/AuthContext"
import { useTranslation } from "react-i18next"
import LoginForm from "./LoginForm"

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()
  const { t } = useTranslation()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-900 via-navy-800 to-sky-900">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-navy-600 to-sky-500 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse">
            <span className="text-white font-bold text-2xl">C</span>
          </div>
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-white text-lg">{t("auth.loading")}</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <LoginForm />
  }

  return children
}

export default ProtectedRoute
