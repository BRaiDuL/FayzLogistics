// "use client"

// import { useState, useEffect } from "react"
// import { Link, useLocation } from "react-router-dom"
// import { useTranslation } from "react-i18next"
// import { useTheme } from "../contexts/ThemeContext"
// import { useAuth } from "../contexts/AuthContext"
// import LanguageSelector from "./LanguageSelector"

// const Navigation = () => {
//   const [isOpen, setIsOpen] = useState(false)
//   const [scrolled, setScrolled] = useState(false)
//   const { t } = useTranslation()
//   const { theme, toggleTheme } = useTheme()
//   const { isAuthenticated } = useAuth()
//   const location = useLocation()

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 50)
//     }
//     window.addEventListener("scroll", handleScroll)
//     return () => window.removeEventListener("scroll", handleScroll)
//   }, [])

//   const navItems = [
//     { name: t("nav.home"), path: "/" },
//     { name: t("nav.countries"), path: "/countries-info" },
//     { name: t("nav.products"), path: "/products" },
//     { name: t("nav.contact"), path: "/contact" },
//   ]

//   // Add admin link only for authenticated users
//   if (isAuthenticated) {
//     navItems.push({ name: "Admin", path: "/admin" })
//   }

//   const isActive = (path) => {
//     if (path === "/" && location.pathname === "/") return true
//     if (path !== "/" && location.pathname.startsWith(path)) return true
//     return false
//   }

//   return (
//     <nav
//       className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
//         scrolled ? "bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg" : "bg-transparent"
//       }`}
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-20">
//           {/* Logo */}
//           <Link to="/" className="flex items-center space-x-3 group">
//             <div className="w-12 h-12 bg-gradient-to-r from-navy-600 to-sky-500 rounded-2xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
//               <span className="text-white font-bold text-xl">C</span>
//             </div>
//             <span className="text-2xl font-bold text-navy-900 dark:text-white">{t("nav.logo")}</span>
//           </Link>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-8">
//             {navItems.map((item) => (
//               <Link
//                 key={item.path}
//                 to={item.path}
//                 className={`relative px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
//                   isActive(item.path)
//                     ? "text-navy-600 dark:text-sky-400 bg-navy-50 dark:bg-sky-900/30"
//                     : "text-gray-700 dark:text-gray-300 hover:text-navy-600 dark:hover:text-sky-400 hover:bg-gray-100 dark:hover:bg-gray-800"
//                 }`}
//               >
//                 {item.name}
//                 {isActive(item.path) && (
//                   <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-navy-600 dark:bg-sky-400 rounded-full"></div>
//                 )}
//               </Link>
//             ))}
//           </div>

//           {/* Right Side Controls */}
//           <div className="hidden md:flex items-center space-x-4">
//             <LanguageSelector />
//             <button
//               onClick={toggleTheme}
//               className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
//               aria-label="Toggle theme"
//             >
//               {theme === "dark" ? "☀️" : "🌙"}
//             </button>
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => setIsOpen(!isOpen)}
//             className="md:hidden p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
//             aria-label="Toggle menu"
//           >
//             <div className="w-6 h-6 flex flex-col justify-center items-center">
//               <span
//                 className={`block w-5 h-0.5 bg-current transform transition-all duration-300 ${
//                   isOpen ? "rotate-45 translate-y-1" : "-translate-y-1"
//                 }`}
//               ></span>
//               <span
//                 className={`block w-5 h-0.5 bg-current transition-all duration-300 ${
//                   isOpen ? "opacity-0" : "opacity-100"
//                 }`}
//               ></span>
//               <span
//                 className={`block w-5 h-0.5 bg-current transform transition-all duration-300 ${
//                   isOpen ? "-rotate-45 -translate-y-1" : "translate-y-1"
//                 }`}
//               ></span>
//             </div>
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         <div
//           className={`md:hidden transition-all duration-300 overflow-hidden ${
//             isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
//           }`}
//         >
//           <div className="py-4 space-y-2 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md rounded-2xl mt-2 border border-gray-200 dark:border-gray-700">
//             {navItems.map((item) => (
//               <Link
//                 key={item.path}
//                 to={item.path}
//                 onClick={() => setIsOpen(false)}
//                 className={`block px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
//                   isActive(item.path)
//                     ? "text-navy-600 dark:text-sky-400 bg-navy-50 dark:bg-sky-900/30 mx-2"
//                     : "text-gray-700 dark:text-gray-300 hover:text-navy-600 dark:hover:text-sky-400 hover:bg-gray-100 dark:hover:bg-gray-800 mx-2"
//                 }`}
//               >
//                 {item.name}
//               </Link>
//             ))}
//             <div className="flex items-center justify-center space-x-4 pt-4 border-t border-gray-200 dark:border-gray-700 mx-2">
//               <LanguageSelector />
//               <button
//                 onClick={toggleTheme}
//                 className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
//                 aria-label="Toggle theme"
//               >
//                 {theme === "dark" ? "☀️" : "🌙"}
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </nav>
//   )
// }

// export default Navigation


"use client";

import { useState, useEffect, useCallback, memo } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useTheme } from "../contexts/ThemeContext";
import LanguageSelector from "./LanguageSelector";
import Fayzlog from "../assets/Fayzlog1.png";

// Navigatsiya elementlari konstantasi
const navItems = [
  { path: "/", label: "nav.home" },
  { path: "/products", label: "nav.products" },
  { path: "/contact", label: "nav.contact" },
];

// SVG ikonkalarni alohida komponent sifatida ajratish
const SunIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path
      fillRule="evenodd"
      d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
      clipRule="evenodd"
    />
  </svg>
);

const MoonIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
  </svg>
);

const Navigation = memo(() => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { t } = useTranslation();
  const { isDark, toggleTheme } = useTheme();

  // Scroll hodisasini boshqarish
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // isActive funksiyasini memoizatsiya qilish
  const isActive = useCallback((path) => location.pathname === path, [location.pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? isDark
            ? "bg-blue-900/95 backdrop-blur-xl shadow-2xl border-b border-blue-700/50"
            : "bg-white/95 backdrop-blur-xl shadow-2xl border-b border-gray-200/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-3 group">
            <div
              className={`w-12 h- rounded-xl flex items-center jus9tify-center transform transition-all duration-300 group-hover:rotate-12 group-hover:scale-110 ${
                isDark
                  ? "bg-gradient-to-br from-cyan-400 to-blue-500 shadow-lg shadow-cyan-500/25"
                  : "bg-gradient-to-br from-blue-600 to-indigo-600 shadow-lg shadow-blue-500/25"
              }`}
            >
              <img className="rounded-xl" src={Fayzlog} alt="Logo" />
            </div>
            <span
              className={`font-bold text-xl transition-all duration-300 ${
                scrolled ? (isDark ? "text-white" : "text-gray-900") : "text-white drop-shadow-lg"
              }`}
            >
              {t("nav.logo")}
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-3 py-2 rounded-lg transition-all duration-300 hover:scale-105 group ${
                  isActive(item.path)
                    ? isDark
                      ? "text-cyan-400 font-semibold"
                      : "text-blue-600 font-semibold"
                    : scrolled
                      ? isDark
                        ? "text-gray-300 hover:text-cyan-400"
                        : "text-gray-700 hover:text-blue-600"
                      : "text-white hover:text-cyan-300 drop-shadow-lg"
                }`}
              >
                {t(item.label)}
                {isActive(item.path) && (
                  <div
                    className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full ${
                      isDark ? "bg-cyan-400" : "bg-blue-600"
                    }`}
                  />
                )}
              </Link>
            ))}

            <button
              onClick={toggleTheme}
              className={`relative p-3 rounded-xl transition-all duration-500 hover:scale-110 group ${
                scrolled
                  ? isDark
                    ? "bg-blue-800/80 hover:bg-blue-700/80 text-cyan-400 shadow-lg shadow-cyan-500/10"
                    : "bg-gray-100/80 hover:bg-gray-200/80 text-blue-600 shadow-lg shadow-blue-500/10"
                  : "bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
              }`}
              aria-label="Toggle theme"
            >
              <div className="relative w-6 h-6">
                <SunIcon
                  className={`absolute inset-0 w-6 h-6 transition-all duration-500 ${
                    isDark ? "opacity-0 rotate-90 scale-0" : "opacity-100 rotate-0 scale-100"
                  }`}
                />
                <MoonIcon
                  className={`absolute inset-0 w-6 h-6 transition-all duration-500 ${
                    isDark ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-0"
                  }`}
                />
              </div>
              <div
                className={`absolute inset-0 rounded-xl transition-all duration-500 ${
                  isDark
                    ? "bg-cyan-400/20 opacity-0 group-hover:opacity-100"
                    : "bg-blue-600/20 opacity-0 group-hover:opacity-100"
                }`}
              />
            </button>

            <LanguageSelector />
          </div>

          <div className="md:hidden flex items-center space-x-3">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-all duration-300 ${
                scrolled ? (isDark ? "text-cyan-400" : "text-blue-600") : "text-white"
              }`}
              aria-label="Toggle theme"
            >
              {isDark ? (
                <SunIcon className="w-5 h-5" />
              ) : (
                <MoonIcon className="w-5 h-5" />
              )}
            </button>

            <LanguageSelector />

            <button
              onClick={() => setIsOpen((prev) => !prev)}
              className={`p-2 rounded-lg transition-all duration-300 ${
                scrolled ? (isDark ? "text-gray-300" : "text-gray-700") : "text-white"
              }`}
            >
              <div className="w-6 h-6 flex flex-col justify-center items-center">
                <span
                  className={`w-6 h-0.5 bg-current transition-all duration-300 ${
                    isOpen ? "rotate-45 translate-y-2" : ""
                  }`}
                />
                <span
                  className={`w-6 h-0.5 bg-current transition-all duration-300 mt-1.5 ${
                    isOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`w-6 h-0.5 bg-current transition-all duration-300 mt-1.5 ${
                    isOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>

        {isOpen && (
          <div
            className={`md:hidden backdrop-blur-xl border-t animate-slide-up ${
              isDark ? "bg-blue-900/95 border-blue-700/50" : "bg-white/95 border-gray-200/50"
            }`}
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2 rounded-md transition-all duration-300 ${
                    isActive(item.path)
                      ? isDark
                        ? "text-cyan-400 bg-blue-800/30 font-semibold"
                        : "text-blue-600 bg-blue-50 font-semibold"
                      : isDark
                        ? "text-gray-300 hover:text-cyan-400 hover:bg-blue-800/30"
                        : "text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                  }`}
                >
                  {t(item.label)}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
});

export default Navigation;