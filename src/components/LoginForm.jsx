"use client"

import { useState } from "react"
import { useTranslation } from "react-i18next"
import { useAuth } from "../contexts/AuthContext"

const LoginForm = () => {
  const [credentials, setCredentials] = useState({ username: "", password: "" })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [showTestData, setShowTestData] = useState(false)
  const { login } = useAuth()
  const { t } = useTranslation()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const result = login(credentials.username, credentials.password)

    if (!result.success) {
      setError(result.error)
    }

    setLoading(false)
  }

  const handleInputChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    })
  }

  const fillTestData = () => {
    setCredentials({ username: "admin", password: "admin123" })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-900 via-navy-800 to-sky-900 px-4">
      <div className="absolute inset-0 bg-[url('/api/placeholder/1920/1080')] bg-cover bg-center opacity-10"></div>

      <div className="relative max-w-md w-full">
        <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-navy-600 to-sky-500 rounded-2xl flex items-center justify-center mx-auto mb-4 transform rotate-12">
              <span className="text-white font-bold text-2xl transform -rotate-12">C</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{t("auth.adminPanel")}</h1>
            <p className="text-gray-600 dark:text-gray-300">{t("auth.loginDescription")}</p>
          </div>

          {/* Test Data Button */}
          <div className="mb-6">
            <button
              type="button"
              onClick={() => setShowTestData(!showTestData)}
              className="w-full text-sm text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 transition-colors"
            >
              {showTestData ? t("auth.hideTestData") : t("auth.showTestData")}
            </button>

            {showTestData && (
              <div className="mt-3 p-4 bg-sky-50 dark:bg-sky-900/30 rounded-lg border border-sky-200 dark:border-sky-700">
                <div className="text-sm text-sky-800 dark:text-sky-200 space-y-1">
                  <p>
                    <strong>{t("auth.username")}:</strong> admin
                  </p>
                  <p>
                    <strong>{t("auth.password")}:</strong> admin123
                  </p>
                </div>
                <button
                  type="button"
                  onClick={fillTestData}
                  className="mt-2 text-xs bg-sky-500 hover:bg-sky-600 text-white px-3 py-1 rounded transition-colors"
                >
                  {t("auth.fillTestData")}
                </button>
              </div>
            )}
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-700 rounded-lg p-4">
                <div className="flex items-center">
                  <span className="text-red-500 mr-2">⚠️</span>
                  <span className="text-red-700 dark:text-red-300 text-sm">{error}</span>
                </div>
              </div>
            )}

            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t("auth.username")}
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={credentials.username}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                placeholder={t("auth.usernamePlaceholder")}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t("auth.password")}
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={credentials.password}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                placeholder={t("auth.passwordPlaceholder")}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-navy-600 to-sky-500 hover:from-navy-700 hover:to-sky-600 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  {t("auth.loggingIn")}
                </>
              ) : (
                <>
                  <span className="mr-2">🔐</span>
                  {t("auth.login")}
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400">{t("auth.secureLogin")}</p>
          </div>
        </div>

        {/* Background Animation */}
        <div className="absolute -top-4 -left-4 w-72 h-72 bg-sky-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -top-4 -right-4 w-72 h-72 bg-navy-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>
    </div>
  )
}

export default LoginForm