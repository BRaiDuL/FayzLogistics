"use client"

import { useTranslation } from "react-i18next"
import { useTheme } from "../contexts/ThemeContext"

const StatsSection = ({ visibleSections, sectionRefs }) => {
  const { t } = useTranslation()
  const { isDark } = useTheme()

  const stats = [
    {
      number: "8000+",
      label: t("stats.clients"),
      icon: "👥",
      color: isDark ? "from-blue-500 to-purple-600" : "from-blue-400 to-purple-500",
    },
    {
      number: "8",
      label: t("stats.experience"),
      icon: "⭐",
      color: isDark ? "from-yellow-500 to-orange-600" : "from-yellow-400 to-orange-500",
    },
    {
      number: "18000+",
      label: t("stats.deliveries"),
      icon: "📦",
      color: isDark ? "from-green-500 to-blue-600" : "from-green-400 to-blue-500",
    },
    {
      number: "3",
      label: t("stats.countries"),
      icon: "🌍",
      color: isDark ? "from-purple-500 to-pink-600" : "from-purple-400 to-pink-500",
    },
  ]

  return (
    <section
      ref={(el) => (sectionRefs.current[1] = el)}
      data-section="stats"
      className={`py-24 relative overflow-hidden transition-colors duration-500 ${
        isDark
          ? "bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900"
          : "bg-gradient-to-br from-indigo-600 via-purple-700 to-pink-800"
      }`}
    >
      <div className="absolute inset-0">
        <div
          className={`absolute top-0 left-0 w-full h-2 animate-gradient-x ${
            isDark
              ? "bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500"
              : "bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400"
          }`}
        ></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center group transform transition-all duration-500 hover:scale-110 ${
                visibleSections.has("stats") ? "animate-bounce-slow" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div
                className={`relative inline-block mb-6 p-6 rounded-3xl bg-gradient-to-br ${stat.color} shadow-2xl group-hover:shadow-3xl transition-all duration-500`}
              >
                <div className="text-6xl md:text-7xl animate-wiggle group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div
                  className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                    isDark ? "bg-white/10" : "bg-white/20"
                  }`}
                ></div>
              </div>
              <div
                className={`text-5xl md:text-6xl font-black mb-3 transition-all duration-500 ${
                  isDark
                    ? "text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300 group-hover:from-cyan-400 group-hover:to-blue-500"
                    : "text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-200 group-hover:from-cyan-300 group-hover:to-blue-400"
                }`}
              >
                {stat.number}
              </div>
              <div
                className={`text-xl font-light transition-colors duration-300 ${
                  isDark ? "text-white/80 group-hover:text-white" : "text-white/90 group-hover:text-white"
                }`}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsSection