"use client"

import { useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { useTheme } from "../contexts/ThemeContext"
import CountriesSwiper from "../components/CountriesSwiper"
import ProcessSwiper from "../components/ProcessSwiper"
import TeamSwiper from "../components/TeamSwiper"
import StatsSection from "../components/StatsSection"
import TestimonialsSection from "../components/TestimonialsSection"
import CTASection from "../components/CTASection"
import Fayzlog from "../assets/Fayzlog.png"
import HeroSection from "../components/HeroSection"


const Home = () => {
  const { t } = useTranslation()
  const { isDark } = useTheme()
  const [visibleSections, setVisibleSections] = useState(new Set())
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const sectionRefs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const section = entry.target.getAttribute("data-section")
            if (section) {
              setVisibleSections((prev) => new Set([...prev, section]))
            }
          }
        })
      },
      { threshold: 0.1 },
    )

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      observer.disconnect()
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  const services = [
    {
      title: t("services.turkey.title"),
      description: t("services.turkey.description"),
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCBo0ci0DKDtRu0-ZIxUlMO4x9mnmrYnMhiQ&s",
      features: Array.isArray(t("services.turkey.features", { returnObjects: true }))
        ? t("services.turkey.features", { returnObjects: true })
        : [],
      gradient: isDark ? "from-red-600 to-orange-600" : "from-red-500 to-orange-500",
      icon: "🇹🇷",
      country: "turkey",
      extra: (t("services.turkey.extra"))
    },
    {
      title: t("services.russia.title"),
      description: t("services.russia.description"),
      image: "https://www.eiu.com/n/wp-content/uploads/2022/03/shutterstock_1923669935-scaled.jpg",
      features: Array.isArray(t("services.russia.features", { returnObjects: true }))
        ? t("services.russia.features", { returnObjects: true })
        : [],
      gradient: isDark ? "from-blue-600 to-indigo-700" : "from-blue-500 to-indigo-600",
      icon: "🇷🇺",
      country: "russia",
      extra: (t("services.russia.extra"))
    },
    {
      title: t("services.china.title"),
      description: t("services.china.description"),
      image: "https://moderndiplomacy.eu/wp-content/uploads/2017/12/china.jpg",
      features: Array.isArray(t("services.china.features", { returnObjects: true }))
        ? t("services.china.features", { returnObjects: true })
        : [],
      gradient: isDark ? "from-yellow-600 to-red-600" : "from-yellow-500 to-red-500",
      icon: "🇨🇳",
      country: "china",
      extra: (t("services.china.extra"))
    },
  ]

  return (
    <div className={`pt-16 transition-colors duration-300 ${isDark ? "bg-gray-900" : "bg-white"}`}>
      {/* Cursor follower */}
      <div
        className="fixed w-6 h-6 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full pointer-events-none z-50 opacity-30 transition-all duration-150 ease-out mix-blend-difference"
        style={{
          left: mousePosition.x - 12,
          top: mousePosition.y - 12,
          transform: "scale(1)",
        }}
      />

      {/* Hero Section */}


      <HeroSection />
      <CountriesSwiper />
      <ProcessSwiper />

     
      <section
        ref={(el) => (sectionRefs.current[0] = el)}
        data-section="services"
        className={`py-24 relative overflow-hidden transition-colors duration-300 ${isDark ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" : "bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50"}`}
      >
        <div className={`absolute inset-0 ${isDark ? "bg-black/20" : "bg-white/20"}`}></div>
        <div className="absolute inset-0 overflow-hidden">
          <div
            className={`absolute -top-40 -right-40 w-80 h-80 rounded-full blur-3xl animate-pulse ${isDark ? "bg-gradient-to-r from-cyan-500/10 to-blue-500/10" : "bg-gradient-to-r from-cyan-500/20 to-blue-500/20"}`}
          ></div>
          <div
            className={`absolute -bottom-40 -left-40 w-80 h-80 rounded-full blur-3xl animate-pulse ${isDark ? "bg-gradient-to-r from-purple-500/10 to-pink-500/10" : "bg-gradient-to-r from-purple-500/20 to-pink-500/20"}`}
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2
              className={`text-5xl md:text-7xl font-black mb-8 ${visibleSections.has("services") ? "animate-slide-up" : "opacity-0"
                } ${isDark ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500" : "text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-blue-700 to-purple-800"}`}
            >
              {t("services.title")}
            </h2>
            <p
              className={`text-2xl max-w-3xl mx-auto font-light ${visibleSections.has("services") ? "animate-slide-up" : "opacity-0"
                } ${isDark ? "text-gray-300" : "text-gray-700"}`}
              style={{ animationDelay: "0.3s" }}
            >
              {t("services.description")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className={`group relative backdrop-blur-lg rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 hover:rotate-1 transition-all duration-500 ${visibleSections.has("services") ? "animate-zoom-in" : "opacity-0"
                  } ${isDark ? "bg-gray-800/50 border border-gray-700/50" : "bg-white/80 border border-gray-200/50"}`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    className="w-full h-full object-cover transform group-hover:scale-125 transition-transform duration-700"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-80 group-hover:opacity-60 transition-opacity duration-500`}
                  ></div>
                  <div className="absolute top-4 right-4 text-4xl group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                </div>

                <div className="p-8 relative">
                  <h3
                    className={`text-2xl md:text-3xl font-black mb-4 transition-colors duration-300 ${isDark ? "text-white group-hover:text-cyan-300" : "text-gray-900 group-hover:text-blue-600"}`}
                  >
                    {service.title}
                  </h3>
                  <p className={`mb-6 text-lg leading-relaxed ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                    {service.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className={`flex items-center transition-colors duration-300 ${isDark ? "text-gray-400 group-hover:text-white" : "text-gray-600 group-hover:text-gray-900"}`}
                      >
                        <span
                          className={`w-3 h-3 rounded-full mr-4 animate-pulse ${isDark ? "bg-gradient-to-r from-cyan-400 to-blue-500" : "bg-gradient-to-r from-cyan-500 to-blue-600"}`}
                        ></span>
                        {feature}
                      </li>

                    ))}
                    {/* <p className={`mb-6 text-lg leading-relaxed ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                      {service.extra}
                    </p> */}
                  </ul>
                  {/* <a
                    href={`/countries/${service.country}`}
                    className={`block w-full font-bold py-4 rounded-2xl transform group-hover:scale-105 transition-all duration-300 shadow-lg text-center ${isDark ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-gray-900 hover:shadow-cyan-400/25" : "bg-gradient-to-r from-cyan-600 to-blue-700 text-white hover:shadow-cyan-600/25"}`}
                  >
                    {t("services.learnMore")}
                  </a> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <StatsSection visibleSections={visibleSections} sectionRefs={sectionRefs} />
      {/* <TestimonialsSection visibleSections={visibleSections} sectionRefs={sectionRefs} /> */}
      <CTASection />

    </div>
  )
}

export default Home
