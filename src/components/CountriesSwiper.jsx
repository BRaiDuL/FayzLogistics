"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, Autoplay, EffectCards } from "swiper/modules"
import { useTranslation } from "react-i18next"
import { useTheme } from "../contexts/ThemeContext"
import { Link } from "react-router-dom"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import "swiper/css/effect-cards"

const CountriesSwiper = () => {
  const { t } = useTranslation()
  const { isDark } = useTheme()

  const countries = [
    {
      id: "turkey",
      name: t("countries.turkey.name"),
      flag: "🇹🇷",
      image: "https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: t("countries.turkey.description"),
      deliveryTime: t("countries.turkey.deliveryTime"),
      specialties: Array.isArray(t("countries.turkey.specialties", { returnObjects: true }))
        ? t("countries.turkey.specialties", { returnObjects: true })
        : [],
      color: isDark ? "from-red-600 to-red-700" : "from-red-500 to-red-600",
    },
    {
      id: "russia",
      name: t("countries.russia.name"),
      flag: "🇷🇺",
      image: "https://images.pexels.com/photos/2363/france-landmark-lights-night.jpg?auto=compress&cs=tinysrgb&w=800",
      description: t("countries.russia.description"),
      deliveryTime: t("countries.russia.deliveryTime"),
      specialties: Array.isArray(t("countries.russia.specialties", { returnObjects: true }))
        ? t("countries.russia.specialties", { returnObjects: true })
        : [],
      color: isDark ? "from-blue-600 to-blue-700" : "from-blue-500 to-blue-600",
    },
    {
      id: "china",
      name: t("countries.china.name"),
      flag: "🇨🇳",
      image: "https://images.pexels.com/photos/2412603/pexels-photo-2412603.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: t("countries.china.description"),
      deliveryTime: t("countries.china.deliveryTime"),
      specialties: Array.isArray(t("countries.china.specialties", { returnObjects: true }))
        ? t("countries.china.specialties", { returnObjects: true })
        : [],
      color: isDark ? "from-yellow-600 to-red-600" : "from-yellow-500 to-red-500",
    },
  ]

  return (
    <section
      className={`py-20 transition-colors duration-500 overflow-hidden ${isDark ? "bg-gradient-to-br from-gray-900 to-gray-800" : "bg-gradient-to-br from-gray-50 to-white"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-6 animate-slide-up ${isDark
                ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500"
                : "text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600"
              }`}
          >
            {t("countries.title")}
          </h2>
          <p
            className={`text-xl max-w-2xl mx-auto animate-slide-up ${isDark ? "text-gray-300" : "text-gray-600"}`}
            style={{ animationDelay: "0.3s" }}
          >
            {t("countries.description")}
          </p>
        </div>

        <Swiper
          effect={"cards"}
          grabCursor={true}
          modules={[EffectCards, Navigation, Pagination, Autoplay]}
          navigation={true}
          pagination={{ clickable: true }}
          autoplay={{ delay: 6000 }}
          className="countries-swiper max-w-sm mx-auto"
        >
          {countries.map((country, index) => (
            <SwiperSlide key={index}>
              <div
                className={`rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-500 ${isDark ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"
                  }`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={country.image || "/placeholder.svg"}
                    alt={country.name}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${country.color} opacity-80`}></div>
                  <div className="absolute top-4 right-4 text-4xl animate-bounce-slow">{country.flag}</div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-2xl font-bold drop-shadow-lg">{country.name}</h3>
                    <p className="text-sm opacity-90 drop-shadow-md">{country.deliveryTime}</p>
                  </div>
                </div>

                <div className="p-6">
                  <p className={`mb-4 ${isDark ? "text-gray-300" : "text-gray-600"}`}>{country.description}</p>

                  {/* <div className="flex flex-wrap gap-2 mb-4">
                    {country.specialties.map((specialty, idx) => (
                      <span
                        key={idx}
                        className={`px-3 py-1 rounded-full text-sm font-medium transition-colors duration-300 ${isDark
                            ? "bg-cyan-900/30 text-cyan-400 border border-cyan-700/50"
                            : "bg-blue-100 text-blue-700 border border-blue-200"
                          }`}
                      >
                        {specialty}
                      </span>
                    ))}
                  </div> */}

                  {/* <Link
                    to={`/countries/${country.id}`}
                    className={`block w-full font-bold py-3 rounded-lg text-center transition-all duration-300 transform hover:scale-105 shadow-lg ${
                      isDark
                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-cyan-500/25"
                        : "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-blue-500/25"
                    }`}
                  >
                    {t("countries.learnMore")}
                  </Link> */}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

export default CountriesSwiper
