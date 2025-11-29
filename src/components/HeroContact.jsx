// import { useTranslation } from "react-i18next"

// const HeroContact = ({ isDark }) => {
//   const { t } = useTranslation()

//   return (
//     <section
//       className={`relative py-20 ${
//         isDark
//           ? "bg-gradient-to-br from-gray-900/95 to-gray-800/90"
//           : "bg-gradient-to-br from-blue-600/90 to-indigo-700/80"
//       }`}
//     >
//       <div className="flex justify-center">
//         <h1
//           className={`pt-[40px] pb-[100px] text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-4 sm:mb-6 animate-slide-up leading-tight ${
//             isDark
//               ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500"
//               : "text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-blue-700 to-purple-800"
//           }`}
//         >
//           {t("nav.logo")}
//         </h1>
//       </div>

//       <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
//         <h1
//           className={`text-4xl md:text-6xl font-bold mb-6 animate-slide-up ${
//             isDark ? "text-white" : "text-white"
//           }`}
//         >
//           {t("contact.title")}
//         </h1>
//         <p
//           className={`text-xl md:text-2xl max-w-3xl mx-auto animate-slide-up ${
//             isDark ? "text-gray-300" : "text-blue-100"
//           }`}
//           style={{ animationDelay: "0.3s" }}
//         >
//           {t("contact.description")}
//         </p>
//       </div>
//     </section>
//   )
// }

// export default HeroContact

import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, EffectFade } from "swiper/modules"
import { useTranslation } from "react-i18next"
import "swiper/css"
import "swiper/css/effect-fade"

const images = [
  "https://d2rdhxfof4qmbb.cloudfront.net/wp-content/uploads/20180618183832/Cappadocia-Turkey.jpg",
  "https://www.eiu.com/n/wp-content/uploads/2022/03/shutterstock_1923669935-scaled.jpg",
  "https://moderndiplomacy.eu/wp-content/uploads/2017/12/china.jpg"
]

const HeroSection = ({ isDark }) => {
  const { t } = useTranslation()

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Свайпер фоновых изображений */}
      <Swiper
        modules={[Autoplay, EffectFade]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        effect="fade"
        loop
        className="absolute inset-0 w-full h-full -z-10"
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <div
              className="w-full h-screen bg-cover bg-center"
              style={{
                backgroundImage: `url(${img})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundPosition: "center",
                filter: isDark ? "brightness(0.5)" : "brightness(0.75)"
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Контент поверх фона */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center">
        <h1
          className={`text-4xl sm:text-5xl md:text-7xl font-black mb-4 animate-slide-up leading-tight ${
            isDark
              ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500"
              : "text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-blue-700 to-purple-800"
          }`}
        >
          {t("nav.logo")}
        </h1>

        <h2
          className={`text-2xl md:text-4xl font-semibold animate-slide-up ${
            isDark ? "text-white" : "text-blue-100"
          }`}
          style={{ animationDelay: "0.3s" }}
        >
          {t("contact.title")}
        </h2>

        <p
          className={`mt-4 text-lg md:text-xl max-w-2xl animate-slide-up ${
            isDark ? "text-gray-300" : "text-white"
          }`}
          style={{ animationDelay: "0.6s" }}
        >
          {t("contact.description")}
        </p>
      </div>
    </section>
  )
}

export default HeroSection


