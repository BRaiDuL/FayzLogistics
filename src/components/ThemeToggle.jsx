// import { useTheme } from '../contexts/ThemeContext'

// const ThemeToggle = () => {
//   const { isDark, toggleTheme } = useTheme()

//   return (
//     <button
//       onClick={toggleTheme}
//       className="relative w-16 h-8 bg-gray-300 dark:bg-gray-600 rounded-full p-1 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
//       aria-label="Toggle theme"
//     >
//       <div
//         className={`w-6 h-6 bg-white dark:bg-gray-800 rounded-full shadow-lg transform transition-all duration-300 flex items-center justify-center ${
//           isDark ? 'translate-x-8' : 'translate-x-0'
//         }`}
//       >
//         {isDark ? (
//           <span className="text-yellow-400 text-sm">🌙</span>
//         ) : (
//           <span className="text-yellow-500 text-sm">☀️</span>
//         )}
//       </div>
//     </button>
//   )
// }

// export default ThemeToggle

    import { useTheme } from '../contexts/ThemeContext'

    const ThemeToggle = () => {
    const { isDark, toggleTheme } = useTheme()

    return (
        <button
        onClick={toggleTheme}
        className="relative w-16 h-8 bg-gray-300 dark:bg-gray-600 rounded-full p-1 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
        aria-label="Toggle theme"
        >
        <div
            className={`w-6 h-6 bg-white dark:bg-gray-800 rounded-full shadow-lg transform transition-all duration-300 flex items-center justify-center ${
            isDark ? 'translate-x-8' : 'translate-x-0'
            }`}
        >
            {isDark ? (
            <span className="text-yellow-400 text-sm">🌙</span>
            ) : (
            <span className="text-yellow-500 text-sm">☀️</span>
            )}
        </div>
        </button>
    )
    }

    export default ThemeToggle



