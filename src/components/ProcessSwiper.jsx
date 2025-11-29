"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, Autoplay, EffectCube } from "swiper/modules"
import { useTranslation } from "react-i18next"
import { useTheme } from "../contexts/ThemeContext"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import "swiper/css/effect-cube"

const ProcessSwiper = () => {
  const { t } = useTranslation()
  const { isDark } = useTheme()

  const steps = [
    {
      step: "01",
      title: t("process.steps.application.title"),
      description: t("process.steps.application.description"),
      icon: "📝",
      color: isDark ? "from-blue-600 to-cyan-600" : "from-blue-500 to-cyan-500",
    },
    {
      step: "02",
      title: t("process.steps.calculation.title"),
      description: t("process.steps.calculation.description"),
      icon: "💰",
      color: isDark ? "from-green-600 to-emerald-600" : "from-green-500 to-emerald-500",
    },
    {
      step: "03",
      title: t("process.steps.pickup.title"),
      description: t("process.steps.pickup.description"),
      icon: "📦",
      color: isDark ? "from-orange-600 to-red-600" : "from-orange-500 to-red-500",
    },
    {
      step: "04",
      title: t("process.steps.delivery.title"),
      description: t("process.steps.delivery.description"),
      icon: "🚛",
      color: isDark ? "from-purple-600 to-pink-600" : "from-purple-500 to-pink-500",
    },
  ]

  return (
    <section
      className={`py-20 transition-colors duration-500 ${
        isDark
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
          : "bg-gradient-to-br from-blue-600 via-purple-700 to-indigo-800"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-slide-up drop-shadow-lg">
            {t("process.title")}
          </h2>
          <p
            className={`text-xl max-w-2xl mx-auto animate-slide-up drop-shadow-md ${
              isDark ? "text-gray-300" : "text-blue-100"
            }`}
            style={{ animationDelay: "0.3s" }}
          >
            {t("process.description")}
          </p>
        </div>

        <Swiper
          effect={"cube"}
          grabCursor={true}
          cubeEffect={{
            shadow: true,
            slideShadows: true,
            shadowOffset: 20,
            shadowScale: 0.94,
          }}
          pagination={{ clickable: true }}
          navigation={true}
          autoplay={{ delay: 3000 }}
          modules={[EffectCube, Pagination, Navigation, Autoplay]}
          className="process-swiper max-w-lg mx-auto"
        >
          {steps.map((step, index) => (
            <SwiperSlide key={index}>
              <div
                className={`rounded-2xl p-8 shadow-2xl h-96 flex flex-col justify-center items-center text-center transform hover:scale-105 transition-all duration-500 ${
                  isDark ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"
                }`}
              >
                <div
                  className={`w-20 h-20 bg-gradient-to-r ${step.color} rounded-full flex items-center justify-center text-4xl mb-6 animate-bounce-slow shadow-lg`}
                >
                  {step.icon}
                </div>

                <div className={`text-6xl font-bold bg-gradient-to-r ${step.color} bg-clip-text text-transparent mb-4`}>
                  {step.step}
                </div>

                <h3 className={`text-2xl font-bold mb-4 ${isDark ? "text-white" : "text-gray-900"}`}>{step.title}</h3>

                <p className={`leading-relaxed ${isDark ? "text-gray-300" : "text-gray-600"}`}>{step.description}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

export default ProcessSwiper