// "use client"

// import { useTranslation } from "react-i18next"
// import { useState } from "react"

// const LanguageSelector = () => {
//   const { i18n } = useTranslation()
//   const [isOpen, setIsOpen] = useState(false)

//   const languages = [
//     { code: "ru", name: "Русский", flag: "🇷🇺" },
//     { code: "uz", name: "O'zbek", flag: "🇺🇿" },
//     { code: "en", name: "English", flag: "🇺🇸" },
//   ]

//   const currentLanguage = languages.find((lang) => lang.code === i18n.language) || languages[0]

//   const changeLanguage = (langCode) => {
//     i18n.changeLanguage(langCode)
//     setIsOpen(false)
//   }

//   return (
//     <div className="relative">
//       <button
//         onClick={() => setIsOpen(!isOpen)}
//         className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 dark:bg-gray-700/50 backdrop-blur-sm border border-white/20 dark:border-gray-600/50 text-white dark:text-gray-300 hover:bg-white/20 dark:hover:bg-gray-600/50 transition-all duration-300"
//       >
//         <span className="text-lg">{currentLanguage.flag}</span>
//         <span className="text-sm font-medium hidden sm:block">{currentLanguage.name}</span>
//         <svg
//           className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
//           fill="none"
//           stroke="currentColor"
//           viewBox="0 0 24 24"
//         >
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//         </svg>
//       </button>

//       {isOpen && (
//         <div className="absolute top-full mt-2 right-0 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50 min-w-[140px]">
//           {languages.map((language) => (
//             <button
//               key={language.code}
//               onClick={() => changeLanguage(language.code)}
//               className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 ${
//                 i18n.language === language.code
//                   ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
//                   : "text-gray-700 dark:text-gray-300"
//               }`}
//             >
//               <span className="text-lg">{language.flag}</span>
//               <span className="text-sm font-medium">{language.name}</span>
//               {i18n.language === language.code && <span className="ml-auto text-blue-500">✓</span>}
//             </button>
//           ))}
//         </div>
//       )}
//     </div>
//   )
// }

// export default LanguageSelector
// 1


// "use client"

// import { useState, useRef, useEffect } from "react"
// import { useTranslation } from "react-i18next"

// const LanguageSelector = () => {
//   const { i18n } = useTranslation()
//   const [isOpen, setIsOpen] = useState(false)
//   const dropdownRef = useRef(null)

//   const languages = [
//     { code: "en", name: "English", flag: "🇺🇸" },
//     { code: "ru", name: "Русский", flag: "🇷🇺" },
//     { code: "uz", name: "O'zbek", flag: "🇺🇿" },
//   ]

//   const currentLanguage = languages.find((lang) => lang.code === i18n.language) || languages[0]

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setIsOpen(false)
//       }
//     }

//     document.addEventListener("mousedown", handleClickOutside)
//     return () => document.removeEventListener("mousedown", handleClickOutside)
//   }, [])

//   const handleLanguageChange = (langCode) => {
//     i18n.changeLanguage(langCode)
//     setIsOpen(false)
//   }

//   return (
//     <div className="relative" ref={dropdownRef}>
//       <button
//         onClick={() => setIsOpen(!isOpen)}
//         className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-white/10 dark:bg-gray-800/50 text-white dark:text-gray-300 hover:bg-white/20 dark:hover:bg-gray-700/50 transition-all duration-300 border border-white/20 dark:border-gray-600"
//       >
//         <span className="text-lg">{currentLanguage.flag}</span>
//         <span className="text-sm font-medium hidden sm:block">{currentLanguage.code.toUpperCase()}</span>
//         <svg
//           className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
//           fill="none"
//           stroke="currentColor"
//           viewBox="0 0 24 24"
//         >
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//         </svg>
//       </button>

//       {isOpen && (
//         <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 py-2 z-50 animate-slide-up">
//           {languages.map((language) => (
//             <button
//               key={language.code}
//               onClick={() => handleLanguageChange(language.code)}
//               className={`w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
//                 currentLanguage.code === language.code
//                   ? "bg-sky-50 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400"
//                   : "text-gray-700 dark:text-gray-300"
//               }`}
//             >
//               <span className="text-xl">{language.flag}</span>
//               <div>
//                 <div className="font-medium">{language.name}</div>
//                 <div className="text-xs text-gray-500 dark:text-gray-400">{language.code.toUpperCase()}</div>
//               </div>
//               {currentLanguage.code === language.code && (
//                 <svg className="w-4 h-4 ml-auto text-sky-500" fill="currentColor" viewBox="0 0 20 20">
//                   <path
//                     fillRule="evenodd"
//                     d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
//                     clipRule="evenodd"
//                   />
//                 </svg>
//               )}
//             </button>
//           ))}
//         </div>
//       )}
//     </div>
//   )
// }

// export default LanguageSelector
// 2



"use client"

import { useState } from "react"
import { useTranslation } from "react-i18next"
import { useTheme } from "../contexts/ThemeContext"

const LanguageSelector = () => {
  const { i18n } = useTranslation()
  const { isDark } = useTheme()
  const [isOpen, setIsOpen] = useState(false)

  const languages = [
    { code: "en", name: "English", flag: "🇺🇸" },
    { code: "ru", name: "Русский", flag: "🇷🇺" },
    { code: "uz", name: "O'zbek", flag: "🇺🇿" },
  ]

  const currentLanguage = languages.find((lang) => lang.code === i18n.language) || languages[0]

  const handleLanguageChange = (langCode) => {
    i18n.changeLanguage(langCode)
    setIsOpen(false)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 hover:scale-105 group ${
          isDark
            ? "bg-gray-800/80 hover:bg-gray-700/80 text-gray-300 border border-gray-600/50 shadow-lg shadow-gray-900/20"
            : "bg-white/80 hover:bg-white/90 text-gray-700 border border-gray-300/50 shadow-lg shadow-gray-500/10"
        }`}
      >
        <span className="text-lg animate-bounce-slow">{currentLanguage.flag}</span>
        <span className="hidden sm:block text-sm font-medium">{currentLanguage.code.toUpperCase()}</span>
        <svg
          className={`w-4 h-4 transition-all duration-300 ${isOpen ? "rotate-180" : ""} ${
            isDark ? "text-cyan-400" : "text-blue-600"
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div
          className={`absolute top-full right-0 mt-2 w-48 rounded-xl shadow-2xl border py-2 z-50 animate-slide-up backdrop-blur-xl ${
            isDark ? "bg-gray-800/95 border-gray-600/50" : "bg-white/95 border-gray-200/50"
          }`}
        >
          {languages.map((language) => (
            <button
              key={language.code}
              onClick={() => handleLanguageChange(language.code)}
              className={`w-full flex items-center space-x-3 px-4 py-3 text-left transition-all duration-300 hover:scale-[1.02] ${
                currentLanguage.code === language.code
                  ? isDark
                    ? "bg-cyan-900/30 text-cyan-400 border-l-2 border-cyan-400"
                    : "bg-blue-50 text-blue-600 border-l-2 border-blue-600"
                  : isDark
                    ? "text-gray-300 hover:bg-gray-700/50 hover:text-cyan-400"
                    : "text-gray-700 hover:bg-gray-50 hover:text-blue-600"
              }`}
            >
              <span className="text-lg">{language.flag}</span>
              <span className="font-medium">{language.name}</span>
              {currentLanguage.code === language.code && (
                <svg
                  className={`w-4 h-4 ml-auto ${isDark ? "text-cyan-400" : "text-blue-600"}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default LanguageSelector
