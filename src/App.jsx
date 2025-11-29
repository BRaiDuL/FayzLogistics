"use client"

import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "./contexts/ThemeContext"
import { AdminProvider } from "./contexts/AdminContext"
import { AuthProvider } from "./contexts/AuthContext"
import Navigation from "./components/Navigation"
import Home from "./pages/Home"
import CountryPage from "./pages/CountryPage"
import Products from "./pages/Products"
import Contact from "./pages/Contact"
import CountriesInfo from "./pages/CountriesInfo"
import AdminPanel from "./pages/AdminPanel"
import ProtectedRoute from "./components/ProtectedRoute"
import "./i18n"

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AdminProvider>
          <Router>
            <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
              <Navigation />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/countries/:country" element={<CountryPage />} />
                {/* <Route path="/countries-info" element={<CountriesInfo />} /> */}
                <Route path="/products" element={<Products />} />
                <Route path="/contact" element={<Contact />} />
                {/* <Route
                  path="/admin"
                  element={
                    <ProtectedRoute>
                      <AdminPanel />
                    </ProtectedRoute>
                  }
                /> */}
              </Routes>
            </div>
          </Router>
        </AdminProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App