// "use client"

// import { useTranslation } from "react-i18next"
// import { useTheme } from "../contexts/ThemeContext"
// import { Link } from "react-router-dom"

// const CTASection = () => {
//   const { t } = useTranslation()
//   const { isDark } = useTheme()

//   return (
//     <section
//       className={`py-24 text-center relative overflow-hidden transition-colors duration-500 ${
//         isDark
//           ? "bg-gradient-to-br from-gray-800 to-gray-700"
//           : "bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900"
//       }`}
//     >
//       <div className="absolute inset-0">
//         <div className="absolute top-0 left-0 w-full h-full">
//           <div
//             className={`absolute top-20 left-20 w-40 h-40 rounded-full blur-2xl animate-pulse ${
//               isDark
//                 ? "bg-gradient-to-r from-cyan-400/20 to-blue-500/20"
//                 : "bg-gradient-to-r from-cyan-400/30 to-blue-500/30"
//             }`}
//           ></div>
//           <div
//             className={`absolute top-40 right-40 w-60 h-60 rounded-full blur-2xl animate-pulse ${
//               isDark
//                 ? "bg-gradient-to-r from-purple-400/20 to-pink-500/20"
//                 : "bg-gradient-to-r from-purple-400/30 to-pink-500/30"
//             }`}
//             style={{ animationDelay: "2s" }}
//           ></div>
//           <div
//             className={`absolute bottom-20 left-1/2 w-80 h-80 rounded-full blur-3xl animate-pulse ${
//               isDark
//                 ? "bg-gradient-to-r from-yellow-400/10 to-orange-500/10"
//                 : "bg-gradient-to-r from-yellow-400/20 to-orange-500/20"
//             }`}
//             style={{ animationDelay: "4s" }}
//           ></div>
//         </div>
//       </div>
//       <div className="max-w-5xl mx-auto px-4 relative z-10">
//         <div className="mb-12">
//           <h2
//             className={`text-5xl md:text-7xl font-black mb-8 animate-pulse-slow ${
//               isDark
//                 ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500"
//                 : "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600"
//             }`}
//           >
//             {t("cta.title")}
//           </h2>
//           <p className={`text-2xl md:text-3xl mb-4 font-light ${isDark ? "text-gray-300" : "text-white/90"}`}>
//             {t("cta.description")}
//           </p>
//           <div
//             className={`flex items-center justify-center gap-4 text-lg ${isDark ? "text-white/70" : "text-white/70"}`}
//           >
//             <span className="flex items-center gap-2">
//               <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
//               {t("hero.online247")}
//             </span>
//             <span className="w-1 h-6 bg-white/30"></span>
//             <span className="flex items-center gap-2">
//               <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
//               {t("hero.freeConsultation")}
//             </span>
//           </div>
//         </div>
//           {/* <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
//             <button
//               className={`group relative px-10 py-5 font-black text-xl rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden ${
//                 isDark
//                   ? "bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-gray-900"
//                   : "bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white"
//               }`}
//             >
//               <span className="relative z-10 flex items-center gap-3">
//                 <span>{t("cta.getConsultation")}</span>
//                 <span className="group-hover:translate-x-1 transition-transform duration-300">💬</span>
//               </span>
//               <div
//                 className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
//                   isDark ? "bg-gradient-to-r from-purple-500 to-pink-500" : "bg-gradient-to-r from-purple-600 to-pink-600"
//                 }`}
//               ></div>
//             </button>
//             <button
//               className={`group relative px-10 py-5 font-black text-xl rounded-full backdrop-blur-sm transition-all duration-300 transform hover:scale-105 ${
//                 isDark
//                   ? "bg-transparent border-2 border-white/30 text-white hover:bg-white/10 hover:border-white"
//                   : "bg-transparent border-2 border-white/50 text-white hover:bg-white/10 hover:border-white"
//               }`}
//             >
//               <span className="flex items-center gap-3">
//                 <span>{t("cta.calculateCost")}</span>
//                 <span className="group-hover:rotate-12 transition-transform duration-300">🧮</span>
//               </span>
//             </button>
//           </div> */}
//         <div className="grid md:grid-cols-3 gap-6 mt-16">
//           {[
//             { icon: "📞", title: t("cta.phone"), value: "+998 (90) 123-45-67" },
//             { icon: "📱", title: t("cta.email"), value: "https://t.me/Fayzlogisticss" },
//             { icon: "⏰", title: t("cta.workingHours"), value: t("cta.workingTime") },
//           ].map((item, index) => (
//             <div
//               key={index}
//               className={`backdrop-blur-lg rounded-2xl p-6 transform hover:scale-105 transition-all duration-300 border ${
//                 isDark ? "bg-white/5 border-white/10" : "bg-white/10 border-white/20"
//               }`}
//             >
//               <div className="text-4xl mb-3">{item.icon}</div>
//               <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
//               <a className="text-white/80">{item.value}</a>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }

// export default CTASection




"use client"

import { useTranslation } from "react-i18next"
import { useTheme } from "../contexts/ThemeContext"
import { Link } from "react-router-dom"

const CTASection = () => {
  const { t } = useTranslation()
  const { isDark } = useTheme()

  return (
    <section
      className={`py-24 text-center relative overflow-hidden transition-colors duration-500 ${isDark
        ? "bg-gradient-to-br from-gray-800 to-gray-700"
        : "bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900"
        }`}
    >
      {/* Фоны-анимации */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full">
          <div
            className={`absolute top-20 left-20 w-40 h-40 rounded-full blur-2xl animate-pulse ${isDark
              ? "bg-gradient-to-r from-cyan-400/20 to-blue-500/20"
              : "bg-gradient-to-r from-cyan-400/30 to-blue-500/30"
              }`}
          />
          <div
            className={`absolute top-40 right-40 w-60 h-60 rounded-full blur-2xl animate-pulse ${isDark
              ? "bg-gradient-to-r from-purple-400/20 to-pink-500/20"
              : "bg-gradient-to-r from-purple-400/30 to-pink-500/30"
              }`}
            style={{ animationDelay: "2s" }}
          />
          <div
            className={`absolute bottom-20 left-1/2 w-80 h-80 rounded-full blur-3xl animate-pulse ${isDark
              ? "bg-gradient-to-r from-yellow-400/10 to-orange-500/10"
              : "bg-gradient-to-r from-yellow-400/20 to-orange-500/20"
              }`}
            style={{ animationDelay: "4s" }}
          />
        </div>
      </div>

      {/* Контент */}
      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <div className="mb-12">
          <h2
            className={`text-5xl md:text-7xl font-black mb-8 animate-pulse-slow ${isDark
              ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500"
              : "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600"
              }`}
          >
            {t("cta.title")}
          </h2>
          <p
            className={`text-2xl md:text-3xl mb-4 font-light ${isDark ? "text-gray-300" : "text-white/90"
              }`}
          >
            {t("cta.description")}
          </p>
          <div
            className={`flex items-center justify-center gap-4 text-lg ${isDark ? "text-white/70" : "text-white/70"
              }`}
          >
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              {t("hero.online247")}
            </span>
            <span className="w-1 h-6 bg-white/30"></span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
              {t("hero.freeConsultation")}
            </span>
          </div>
        </div>

        {/* Кнопки */}
        {/* <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
          <button
            className={`group relative px-10 py-5 font-black text-xl rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden ${
              isDark
                ? "bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-gray-900"
                : "bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white"
            }`}
          >
            <span className="relative z-10 flex items-center gap-3">
              <span>{t("cta.getConsultation")}</span>
              <span className="group-hover:translate-x-1 transition-transform duration-300">💬</span>
            </span>
            <div
              className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                isDark
                  ? "bg-gradient-to-r from-purple-500 to-pink-500"
                  : "bg-gradient-to-r from-purple-600 to-pink-600"
              }`}
            ></div>
          </button>

          <Link to="/calculate">
            <button
              className={`group relative px-10 py-5 font-black text-xl rounded-full backdrop-blur-sm transition-all duration-300 transform hover:scale-105 ${
                isDark
                  ? "bg-transparent border-2 border-white/30 text-white hover:bg-white/10 hover:border-white"
                  : "bg-transparent border-2 border-white/50 text-white hover:bg-white/10 hover:border-white"
              }`}
            >
              <span className="flex items-center gap-3">
                <span>{t("cta.calculateCost")}</span>
                <span className="group-hover:rotate-12 transition-transform duration-300">🧮</span>
              </span>
            </button>
          </Link>
        </div> */}

        {/* Контактная информация */}
        <div className="grid grid-cols-3 md:grid-cols-3 gap-4 mt-16">
          {[
            {
              icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8RBTvNY89DL4sEbY7X0MOJuBZ5lIvArih_g&s",
              title: t("cta.phone"),
              value: "+998 (97)135 55 54 ",
              href: "tel:+998901234567",
            },
            {
              icon: "https://store-images.s-microsoft.com/image/apps.55245.13537716651231321.3067a421-6c2f-48a9-b77c-1e38e19146e6.10e2aa49-52ca-4e79-9a61-b6422978afb9",
              title: t("cta.email"),
              value: "https://t.me/Fayzlogisticss",
              href: "https://t.me/Fayzlogisticss",
            },
            {
              icon: "https://as2.ftcdn.net/jpg/02/19/11/73/1000_F_219117323_gUF4YprvBiIkObqYc1IkyGllUOVkL4or.jpg",
              title: t("cta.workingHours"),
              value: t("cta.workingTime"),
              href: null,
            },
          ].map((item, index) => (
            <div
              key={index}
              className={`flex flex-col items-center backdrop-blur-lg rounded-xl p-4 transform hover:scale-105 transition-all duration-300 border 
        ${isDark ? "bg-white/5 border-white/10" : "bg-white/10 border-white/20"}`}
            >
              <a href={item.href}>
                <img
                  className="mb-2 w-[50px] md:w-[70px] rounded-full"
                  src={item.icon}
                  alt=""
                />
              </a>
              <h3 className="text-white font-bold text-xs md:text-base mb-1 text-center">
                {item.title}
              </h3>
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 underline text-[7px] md:text-sm text-center break-words "
                >
                  {item.value}
                </a>
              ) : (
                <p className="text-white/80 text-[10px] md:text-sm text-center">
                  {item.value}
                </p>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>



  )
}

export default CTASection





