"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, Autoplay, EffectFlip } from "swiper/modules"
import { useTranslation } from "react-i18next"
import { useTheme } from "../contexts/ThemeContext"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import "swiper/css/effect-flip"

const TeamSwiper = () => {
  const { t } = useTranslation()
  const { isDark } = useTheme()

  const team = [
    {
      name: t("team.members.alexey.name"),
      position: t("team.members.alexey.position"),
      experience: t("team.members.alexey.experience"),
      photo: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400",
      specialization: t("team.members.alexey.specialization"),
      languages: Array.isArray(t("team.members.alexey.languages", { returnObjects: true }))
        ? t("team.members.alexey.languages", { returnObjects: true })
        : [],
      contact: "@alexey_cargo",
    },
    {
      name: t("team.members.maria.name"),
      position: t("team.members.maria.position"),
      experience: t("team.members.maria.experience"),
      photo: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400",
      specialization: t("team.members.maria.specialization"),
      languages: Array.isArray(t("team.members.maria.languages", { returnObjects: true }))
        ? t("team.members.maria.languages", { returnObjects: true })
        : [],
      contact: "@maria_turkey",
    },
    {
      name: t("team.members.dmitry.name"),
      position: t("team.members.dmitry.position"),
      experience: t("team.members.dmitry.experience"),
      photo: "https://images.pexels.com/photos/2741701/pexels-photo-2741701.jpeg?auto=compress&cs=tinysrgb&w=400",
      specialization: t("team.members.dmitry.specialization"),
      languages: Array.isArray(t("team.members.dmitry.languages", { returnObjects: true }))
        ? t("team.members.dmitry.languages", { returnObjects: true })
        : [],
      contact: "@dmitry_china",
    },
    {
      name: t("team.members.anna.name"),
      position: t("team.members.anna.position"),
      experience: t("team.members.anna.experience"),
      photo: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400",
      specialization: t("team.members.anna.specialization"),
      languages: Array.isArray(t("team.members.anna.languages", { returnObjects: true }))
        ? t("team.members.anna.languages", { returnObjects: true })
        : [],
      contact: "@anna_russia",
    },
  ]

  return (
    <section
      className={`py-20 transition-colors duration-500 ${
        isDark ? "bg-gradient-to-br from-gray-900 to-gray-800" : "bg-gradient-to-br from-gray-50 to-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-6 animate-slide-up ${
              isDark
                ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500"
                : "text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600"
            }`}
          >
            {t("team.title")}
          </h2>
          <p
            className={`text-xl max-w-2xl mx-auto animate-slide-up ${isDark ? "text-gray-300" : "text-gray-600"}`}
            style={{ animationDelay: "0.3s" }}
          >
            {t("team.description")}
          </p>
        </div>

        <Swiper
          effect={"flip"}
          grabCursor={true}
          pagination={{ clickable: true }}
          navigation={true}
          autoplay={{ delay: 4000 }}
          modules={[EffectFlip, Pagination, Navigation, Autoplay]}
          className="team-swiper max-w-md mx-auto"
        >
          {team.map((member, index) => (
            <SwiperSlide key={index}>
              <div
                className={`rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-500 ${
                  isDark ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"
                }`}
              >
                <div className="relative">
                  <img
                    src={member.photo || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-80 object-cover"
                  />
                  <div
                    className={`absolute inset-0 ${
                      isDark
                        ? "bg-gradient-to-t from-gray-900/90 to-transparent"
                        : "bg-gradient-to-t from-gray-900/80 to-transparent"
                    }`}
                  ></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-2xl font-bold drop-shadow-lg">{member.name}</h3>
                    <p className={`drop-shadow-md ${isDark ? "text-cyan-300" : "text-blue-300"}`}>{member.position}</p>
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-4">
                    <p className={`mb-2 ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                      <span className="font-semibold">{t("team.experience")}</span> {member.experience}
                    </p>
                    <p className={`mb-2 ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                      <span className="font-semibold">{t("team.specialization")}</span> {member.specialization}
                    </p>
                  </div>

                  <div className="mb-4">
                    <p className={`font-semibold mb-2 ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                      {t("team.languages")}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {member.languages.map((lang, idx) => (
                        <span
                          key={idx}
                          className={`px-2 py-1 rounded text-sm transition-colors duration-300 ${
                            isDark
                              ? "bg-cyan-900/30 text-cyan-400 border border-cyan-700/50"
                              : "bg-blue-100 text-blue-700 border border-blue-200"
                          }`}
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href={`https://t.me/${member.contact.replace("@", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block w-full text-center font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg ${
                      isDark
                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-cyan-500/25"
                        : "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-blue-500/25"
                    }`}
                  >
                    {t("team.contact")} {member.contact}
                  </a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

export default TeamSwiper