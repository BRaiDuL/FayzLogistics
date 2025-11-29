"use client"

import { useState } from "react"
import { useTranslation } from "react-i18next"
import { useTheme } from "../contexts/ThemeContext"

const Contact = () => {
  const { t } = useTranslation()
  const { isDark } = useTheme()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  
  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
    setFormData({ name: "", email: "", message: "" })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const contactMethods = [
    {
      icon: "https://store-images.s-microsoft.com/image/apps.55245.13537716651231321.3067a421-6c2f-48a9-b77c-1e38e19146e6.10e2aa49-52ca-4e79-9a61-b6422978afb9",
      title: t("contact.methods.telegram.title"),
      value: "Telegram",
      link: "https://t.me/Fayzlogisticss",
      color: isDark ? "from-blue-400 to-sky-300" : "from-blue-500 to-sky-400",
      description: t("contact.methods.telegram.description"),
    },
    {
      icon: "https://img.freepik.com/free-vector/instagram-logo_1199-122.jpg?semt=ais_incoming&w=740&q=80",
      title: t("contact.methods.instagram.title"),
      value: "fayzlogistics",
      link: "https://www.instagram.com/fayzlogistics?igsh=bTdpMnE5cmhsaTBk&utm_source=qr",
      color: isDark ? "from-pink-400 to-purple-400" : "from-pink-500 to-purple-500",
      description: t("contact.methods.instagram.description"),
    },
    {
      icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8RBTvNY89DL4sEbY7X0MOJuBZ5lIvArih_g&s",
      title: t("contact.methods.phone.title"),
      value: "(97) 135-55-54",
      link: "tel:+998971355554",
      color: isDark ? "from-green-400 to-emerald-300" : "from-green-500 to-emerald-400",
      description: t("contact.methods.phone.description"),
    },
  ]

  return (
    <div
      className={`pt-16 min-h-screen transition-colors duration-300 ${isDark ? "bg-gray-900" : "bg-white"
        }`}
    >
      {/* Hero Section */}
      <section
        className={`relative py-20 bg-cover bg-center ${isDark
          ? "bg-gray-900/90"
          : "bg-blue-700/80"
          }`}
        style={{
          backgroundImage: "url('https://wallpapercrafter.com/desktop1/619378-contact-us-contact-call-us-message-send-phone.jpg')",
        }}
      >
        {/* overlay затемнение */}
        <div className="absolute inset-0 bg-black/60 z-0" />

        <div className="relative z-10 flex justify-center">
          <h1
            className={`pt-[40px] pb-[100px] text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-4 sm:mb-6 animate-slide-up leading-tight ${isDark
              ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500"
              : "text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-blue-700 to-purple-800"
              }`}
          >
            {t("nav.logo")}
          </h1>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1
            className={`text-4xl md:text-6xl font-bold mb-6 animate-slide-up ${isDark ? "text-white" : "text-white"
              }`}
          >
            {t("contact.title")}
          </h1>
          <p
            className={`text-xl md:text-2xl max-w-3xl mx-auto animate-slide-up ${isDark ? "text-gray-300" : "text-blue-100"
              }`}
            style={{ animationDelay: "0.3s" }}
          >
            {t("contact.description")}
          </p>
        </div>
      </section>


      {/* Contact Methods */}
      <section
        className={`py-20 transition-colors duration-300 ${isDark ? "bg-gray-800" : "bg-gray-50"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2
              className={`text-4xl md:text-5xl font-bold mb-6 animate-slide-up ${isDark ? "text-white" : "text-gray-900"
                }`}
            >
              {t("contact.methods.title")}
            </h2>
            <p
              className={`text-xl max-w-2xl mx-auto animate-slide-up ${isDark ? "text-gray-300" : "text-gray-600"
                }`}
              style={{ animationDelay: "0.3s" }}
            >
              {t("contact.methods.description")}
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {contactMethods.map((method, index) => (
              <a
                key={index}
                href={method.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`block rounded-2xl p-8 shadow-2xl card-hover animate-zoom-in group transition-all duration-300 ${isDark ? "bg-gray-700 hover:bg-gray-600" : "bg-white hover:bg-gray-100"
                  }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <img  className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-r ${method.color} rounded-full flex items-center justify-center text-3xl transform group-hover:scale-110 transition-transform group-hover:rotate-12`} src={method.icon} alt="" />
                <h3
                  className={`text-2xl font-bold mb-2 text-center ${isDark ? "text-white" : "text-gray-900"
                    }`}
                >
                  {method.title}
                </h3>
                {method.link.startsWith("tel:") ? (
                  <a
                    href={method.link}
                    className={`font-semibold flex justify-center text-center mb-2 ${isDark ? "text-sky-400" : "text-sky-600"
                      }`}
                  >
                    {method.value}
                  </a>
                ) : (
                  <p
                    className={`font-semibold flex justify-center text-center mb-2 ${isDark ? "text-sky-400" : "text-sky-600"
                      }`}
                  >
                    {method.value}
                  </p>
                )}
                <p
                  className={`text-center text-sm ${isDark ? "text-gray-300" : "text-gray-600"
                    }`}
                >
                  {method.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>



      {/* /* <section
        className={`py-20 transition-colors duration-300 ${isDark ? "bg-gray-900" : "bg-white"
          }`}
      >
        <div className="max-w-5xl mx-auto px-4">
          <h2
            className={`text-3xl md:text-4xl font-bold mb-6 text-center ${isDark ? "text-white" : "text-gray-900"
              }`}
          >
            Адрес: Mega Planet, Ташкент
          </h2>

        
          <div className="w-full h-[400px] rounded-xl overflow-hidden shadow-lg mb-6">
            <iframe
              src="https://yandex.com/map-widget/v1/?um=constructor%3Af88e80e0a97aeefc9b8ef6b8f808b7032c63e2c4a088a442bc6df8f27ff52e86&source=constructor"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              title="Mega Planet на карте"
            ></iframe>
          </div>

        
          <div className="text-center">
            <button
              onClick={() => {
                const lat = 41.311081
                const lon = 69.279619
                const routeLink = `https://3.redirect.appmetrica.yandex.com/route?end-lat=${lat}&end-lon=${lon}&ref=chatgpt`
                window.open(routeLink, "_blank")
              }}
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-3 rounded-xl shadow-md transition"
            >
              Построить маршрут в Яндекс Go
            </button>
          </div>
        </div>
      </section>  */}

    </div>
  )
}

export default Contact




