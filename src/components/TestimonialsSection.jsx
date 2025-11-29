

// import { Swiper, SwiperSlide } from "swiper/react"
// import { Pagination, Autoplay, EffectCoverflow } from "swiper/modules"
// import { useTranslation } from "react-i18next"
// import { useTheme } from "../contexts/ThemeContext"
// import "swiper/css"
// import "swiper/css/navigation"
// import "swiper/css/pagination"
// import "swiper/css/effect-coverflow"
// import Client from "../assets/Client.png"
// import Client2 from "../assets/Client2.png"
// import Client3 from "../assets/Client3.png"
// import Client4 from "../assets/Client4.png"
// import Client5 from "../assets/Client5.png"
// import Client6 from "../assets/Client6.png"
// import Client7 from "../assets/Client7.png"

// const TestimonialsSection = ({ visibleSections, sectionRefs }) => {
//   const { t } = useTranslation()
//   const { isDark } = useTheme()

//   const testimonials = [
//   {
//     name: t("testimonials.reviews.alexey.name"),
//     role: t("testimonials.reviews.alexey.role"),
//     text: t("testimonials.reviews.alexey.text"),
//     avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200",
//     rating: 5,
//     company: t("testimonials.reviews.alexey.company"),
//   },
//   {
//     name: t("testimonials.reviews.maria.name"),
//     role: t("testimonials.reviews.maria.role"),
//     text: t("testimonials.reviews.maria.text"),
//     avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200",
//     rating: 5,
//     company: t("testimonials.reviews.maria.company"),
//   },
//   {
//     name: t("testimonials.reviews.dmitry.name"),
//     role: t("testimonials.reviews.dmitry.role"),
//     text: t("testimonials.reviews.dmitry.text"),
//     avatar: "https://images.pexels.com/photos/2741701/pexels-photo-2741701.jpeg?auto=compress&cs=tinysrgb&w=200",
//     rating: 5,
//     company: t("testimonials.reviews.dmitry.company"),
//   },
//   {
//     name: t("testimonials.reviews.dmitry.name"),
//     role: t("testimonials.reviews.dmitry.role"),
//     text: t("testimonials.reviews.dmitry.text"),
//     avatar: Client,
//     rating: 5,
//     company: t("testimonials.reviews.dmitry.company"),
//   },
//   {
//     name: t("testimonials.reviews.dmitry.name"),
//     role: t("testimonials.reviews.dmitry.role"),
//     text: t("testimonials.reviews.dmitry.text"),
//     avatar: Client2,
//     rating: 5,
//     company: t("testimonials.reviews.dmitry.company"),
//   },
//   {
//     name: t("testimonials.reviews.dmitry.name"),
//     role: t("testimonials.reviews.dmitry.role"),
//     text: t("testimonials.reviews.dmitry.text"),
//     avatar: Client3,
//     rating: 5,
//     company: t("testimonials.reviews.dmitry.company"),
//   },
//   {
//     name: t("testimonials.reviews.dmitry.name"),
//     role: t("testimonials.reviews.dmitry.role"),
//     text: t("testimonials.reviews.dmitry.text"),
//     avatar: Client4,
//     rating: 5,
//     company: t("testimonials.reviews.dmitry.company"),
//   },
//   {
//     name: t("testimonials.reviews.dmitry.name"),
//     role: t("testimonials.reviews.dmitry.role"),
//     text: t("testimonials.reviews.dmitry.text"),
//     avatar: Client5,
//     rating: 5,
//     company: t("testimonials.reviews.dmitry.company"),
//   },
//   {
//     name: t("testimonials.reviews.dmitry.name"),
//     role: t("testimonials.reviews.dmitry.role"),
//     text: t("testimonials.reviews.dmitry.text"),
//     avatar: Client6,
//     rating: 5,
//     company: t("testimonials.reviews.dmitry.company"),
//   },
//   {
//     name: t("testimonials.reviews.dmitry.name"),
//     role: t("testimonials.reviews.dmitry.role"),
//     text: t("testimonials.reviews.dmitry.text"),
//     avatar: Client7,
//     rating: 5,
//     company: t("testimonials.reviews.dmitry.company"),
//   },
// ]

//   return (
//     <section
//       ref={(el) => (sectionRefs.current[2] = el)}
//       data-section="testimonials"
//       className={`py-24 relative overflow-hidden transition-colors duration-500 ${isDark ? "bg-gradient-to-br from-gray-900 to-gray-800" : "bg-gradient-to-br from-white to-gray-100"
//         }`}
//     >
//       <div className="absolute inset-0">
//         <div
//           className={`absolute top-20 right-20 w-64 h-64 rounded-full blur-3xl animate-pulse ${isDark
//               ? "bg-gradient-to-r from-purple-400/10 to-pink-400/10"
//               : "bg-gradient-to-r from-purple-400/20 to-pink-400/20"
//             }`}
//         ></div>
//         <div
//           className={`absolute bottom-20 left-20 w-64 h-64 rounded-full blur-3xl animate-pulse ${isDark
//               ? "bg-gradient-to-r from-blue-400/10 to-cyan-400/10"
//               : "bg-gradient-to-r from-blue-400/20 to-cyan-400/20"
//             }`}
//           style={{ animationDelay: "3s" }}
//         ></div>
//       </div>
//       <div className="max-w-7xl mx-auto px-4 relative z-10">
//         <div className="text-center mb-20">
//           <h2
//             className={`text-5xl md:text-6xl font-black mb-8 ${visibleSections.has("testimonials") ? "animate-slide-up" : "opacity-0"
//               } ${isDark
//                 ? "text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400"
//                 : "text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600"
//               }`}
//           >
//             {t("testimonials.title")}
//           </h2>
//           <p
//             className={`text-2xl max-w-3xl mx-auto font-light ${visibleSections.has("testimonials") ? "animate-slide-up" : "opacity-0"
//               } ${isDark ? "text-gray-300" : "text-gray-600"}`}
//             style={{ animationDelay: "0.3s" }}
//           >
//             {t("testimonials.description")}
//           </p>
//         </div>
//         <Swiper
//           effect={"coverflow"}
//           grabCursor={true}
//           centeredSlides={true}
//           slidesPerView={"auto"}
//           coverflowEffect={{
//             rotate: 50,
//             stretch: 0,
//             depth: 100,
//             modifier: 1,
//             slideShadows: true,
//           }}
//           pagination={{ clickable: true }}
//           autoplay={{ delay: 4000 }}
//           modules={[EffectCoverflow, Pagination, Autoplay]}
//           className="testimonials-swiper"
//         >
//           {testimonials.map((testimonial, index) => (
//             <SwiperSlide key={index} className="max-w-lg">
//               <div
//                 className={`group backdrop-blur-lg rounded-3xl p-8 shadow-2xl mx-4 transform hover:scale-105 transition-all duration-500 border ${isDark ? "bg-gray-800/80 border-gray-700/50" : "bg-white/80 border-gray-200/50"
//                   }`}
//               >
//                 <div className="flex items-center mb-8">
//                   <div className="relative">
//                     <img
//                       src={testimonial.avatar || "/placeholder.svg"}
//                       alt={testimonial.name}
//                       className="w-20 h-20 rounded-full object-cover mr-6 border-4 border-gradient-to-r from-purple-400 to-pink-400 group-hover:scale-110 transition-transform duration-300"
//                     />
//                     <div
//                       className={`absolute -bottom-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center ${isDark
//                           ? "bg-gradient-to-r from-green-400 to-blue-500"
//                           : "bg-gradient-to-r from-green-500 to-blue-600"
//                         }`}
//                     >
//                       <span className="text-white text-sm">✓</span>
//                     </div>
//                   </div>
//                   <div>
//                     <h4
//                       className={`font-black text-xl transition-colors duration-300 ${isDark ? "text-white group-hover:text-purple-400" : "text-gray-900 group-hover:text-purple-600"
//                         }`}
//                     >
//                       {testimonial.name}
//                     </h4>
//                     <p className={`font-semibold ${isDark ? "text-purple-400" : "text-purple-600"}`}>
//                       {testimonial.role}
//                     </p>
//                     <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>{testimonial.company}</p>
//                   </div>
//                 </div>
//                 <p
//                   className={`italic text-lg leading-relaxed mb-6 transition-colors duration-300 ${isDark ? "text-gray-300 group-hover:text-white" : "text-gray-700 group-hover:text-gray-900"
//                     }`}
//                 >
//                   "{testimonial.text}"
//                 </p>
//                 <div className="flex justify-between items-center">
//                   <div className="flex text-yellow-400">
//                     {[...Array(testimonial.rating)].map((_, i) => (
//                       <span key={i} className="text-2xl animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}>
//                         ⭐
//                       </span>
//                     ))}
//                   </div>
//                   <div className={`text-sm font-semibold ${isDark ? "text-gray-400" : "text-gray-500"}`}>
//                     {testimonial.rating}.0/5.0
//                   </div>
//                 </div>
//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </div>
//     </section>
//   )
// }

// export default TestimonialsSection

































"use client"


import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination, Autoplay, EffectCoverflow } from "swiper/modules"
import { useTranslation } from "react-i18next"
import { useTheme } from "../contexts/ThemeContext"
import "swiper/css"
import "swiper/css/pagination"
import "swiper/css/effect-coverflow"

import Client from "../assets/Client.jpg"
import Client2 from "../assets/Client2.jpg"
import Client3 from "../assets/Client3.jpg"
import Client4 from "../assets/Client4.jpg"
import Client5 from "../assets/Client5.jpg"
import Client6 from "../assets/Client6.jpg"
import Client7 from "../assets/Client7.jpg"

const TestimonialsSection = ({ visibleSections, sectionRefs }) => {
  const { t } = useTranslation()
  const { isDark } = useTheme()

  // const testimonials = [
  //   {
  //     name: t("testimonials.reviews.alexey.name"),
  //     role: t("testimonials.reviews.alexey.role"),
  //     text: t("testimonials.reviews.alexey.text"),
  //     avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200",
  //     rating: 5,
  //     company: t("testimonials.reviews.alexey.company"),
  //   },
  //   {
  //     name: t("testimonials.reviews.maria.name"),
  //     role: t("testimonials.reviews.maria.role"),
  //     text: t("testimonials.reviews.maria.text"),
  //     avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200",
  //     rating: 5,
  //     company: t("testimonials.reviews.maria.company"),
  //   },
  //   {
  //     name: t("testimonials.reviews.dmitry.name"),
  //     role: t("testimonials.reviews.dmitry.role"),
  //     text: t("testimonials.reviews.dmitry.text"),
  //     avatar: Client,
  //     rating: 5,
  //     company: t("testimonials.reviews.dmitry.company"),
  //   },
  //   {
  //     name: t("testimonials.reviews.dmitry.name"),
  //     role: t("testimonials.reviews.dmitry.role"),
  //     text: t("testimonials.reviews.dmitry.text"),
  //     avatar: Client2,
  //     rating: 5,
  //     company: t("testimonials.reviews.dmitry.company"),
  //   },
  //   {
  //     name: t("testimonials.reviews.dmitry.name"),
  //     role: t("testimonials.reviews.dmitry.role"),
  //     text: t("testimonials.reviews.dmitry.text"),
  //     avatar: Client3,
  //     rating: 5,
  //     company: t("testimonials.reviews.dmitry.company"),
  //   },
  //   {
  //     name: t("testimonials.reviews.dmitry.name"),
  //     role: t("testimonials.reviews.dmitry.role"),
  //     text: t("testimonials.reviews.dmitry.text"),
  //     avatar: Client4,
  //     rating: 5,
  //     company: t("testimonials.reviews.dmitry.company"),
  //   },
  //   {
  //     name: t("testimonials.reviews.dmitry.name"),
  //     role: t("testimonials.reviews.dmitry.role"),
  //     text: t("testimonials.reviews.dmitry.text"),
  //     avatar: Client5,
  //     rating: 5,
  //     company: t("testimonials.reviews.dmitry.company"),
  //   },
  //   {
  //     name: t("testimonials.reviews.dmitry.name"),
  //     role: t("testimonials.reviews.dmitry.role"),
  //     text: t("testimonials.reviews.dmitry.text"),
  //     avatar: Client6,
  //     rating: 5,
  //     company: t("testimonials.reviews.dmitry.company"),
  //   },
  //   {
  //     name: t("testimonials.reviews.dmitry.name"),
  //     role: t("testimonials.reviews.dmitry.role"),
  //     text: t("testimonials.reviews.dmitry.text"),
  //     avatar: Client7,
  //     rating: 5,
  //     company: t("testimonials.reviews.dmitry.company"),
  //   },
  // ]


  const testimonials = [
  {
    name: "Александр М.",
    role: "Бизнесмен",
    text: "Очень доволен работой компании. Груз пришёл вовремя, упаковка была на высоте. Рекомендую!",
    avatar: Client,
    rating: 5,
    company: "ООО «ТехИмпорт»",
  },
  {
    name: "Саида К.",
    role: "Tadbirkor",
    text: "Xitoydan tovar yetkazib berish xizmatidan foydalandim — hammasi a’lo darajada o‘tdi. Yordam xizmati doim aloqada.",
    avatar: Client3,
    rating: 5,
    company: "SaidaStore internet-do‘koni",
  },
  {
    name: "Мурад Р.",
    role: "Логист",
    text: "Отличная логистика! Грузы отслеживаются, приходят без задержек. Это редкость сейчас.",
    avatar: Client2,
    rating: 4,
    company: "AsiaTrade Logistics",
  },
  {
    name: "Polat R.",
    role: "Import-menejer",
    text: "Biz ular bilan bir yildan beri ishlaymiz — hammasi barqaror. Hujjatlar to‘g‘ri rasmiylashtiriladi, muddatlarga qat’iy rioya qilinadi.",
    avatar: Client6,
    rating: 5,
    company: "Global Supplies",
  },
  {
    name: "Aziz Yo.",
    role: "Frilanser",
    text: "Turkiyadan texnika buyurtma qilgan edim. Hech qanday shikastlanmagan, ishonchli qadoqlangan. Rahmat!",
    avatar: Client5,
    rating: 5,
    company: "Shaxsiy buyurtma",
  },
  {
    name: "Наргиза Н.",
    role: "Мама в декрете",
    text: "Заказывала детские вещи из США. Очень быстро доставили, всё целое. Очень довольна!",
    avatar: Client4,
    rating: 4,
    company: "Личный заказ",
  },
  {
    name: "Abdulhamid L.",
    role: "Startaper",
    text: "Xizmat darajasi yuqori, ayniqsa kichik biznes uchun juda qulay. Moslashuvchan shartlar va maqbul narxlar. Rahmat!",
    avatar: Client7,
    rating: 5,
    company: "StartBox",
  },
]


  return (
    <section
      ref={(el) => (sectionRefs.current[2] = el)}
      data-section="testimonials"
      className={`py-24 relative overflow-hidden transition-colors duration-500 ${isDark ? "bg-gradient-to-br from-gray-900 to-gray-800" : "bg-gradient-to-br from-white to-gray-100"}`}
    >
      <div className="absolute inset-0">
        <div
          className={`absolute top-20 right-20 w-64 h-64 rounded-full blur-3xl animate-pulse ${isDark ? "bg-gradient-to-r from-purple-400/10 to-pink-400/10" : "bg-gradient-to-r from-purple-400/20 to-pink-400/20"}`}
        ></div>
        <div
          className={`absolute bottom-20 left-20 w-64 h-64 rounded-full blur-3xl animate-pulse ${isDark ? "bg-gradient-to-r from-blue-400/10 to-cyan-400/10" : "bg-gradient-to-r from-blue-400/20 to-cyan-400/20"}`}
          style={{ animationDelay: "3s" }}
        ></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <h2
            className={`text-5xl md:text-6xl font-black mb-8 ${visibleSections.has("testimonials") ? "animate-slide-up" : "opacity-0"} ${isDark ? "text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400" : "text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600"}`}
          >
            {t("testimonials.title")}
          </h2>
          <p
            className={`text-2xl max-w-3xl mx-auto font-light ${visibleSections.has("testimonials") ? "animate-slide-up" : "opacity-0"} ${isDark ? "text-gray-300" : "text-gray-600"}`}
            style={{ animationDelay: "0.3s" }}
          >
            {t("testimonials.description")}
          </p>
        </div>
        <Swiper
          effect={"coverflow"}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={"auto"}
          coverflowEffect={{
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000 }}
          modules={[EffectCoverflow, Pagination, Autoplay]}
          className="testimonials-swiper"
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index} className="max-w-lg">
              <div
                className={`group backdrop-blur-lg rounded-3xl p-8 shadow-2xl mx-4 transform hover:scale-105 transition-all duration-500 border ${isDark ? "bg-gray-800/80 border-gray-700/50" : "bg-white/80 border-gray-200/50"}`}
              >
                <div className="flex items-center mb-8">
                  <div className="relative">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-20 h-20 rounded-full object-cover mr-6 border-4 border-gradient-to-r from-purple-400 to-pink-400 group-hover:scale-110 transition-transform duration-300"
                    />
                    <div
                      className={`absolute -bottom-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center ${isDark ? "bg-gradient-to-r from-green-400 to-blue-500" : "bg-gradient-to-r from-green-500 to-blue-600"}`}
                    >
                      <span className="text-white text-sm">✓</span>
                    </div>
                  </div>
                  <div>
                    <h4 className={`font-black text-xl transition-colors duration-300 ${isDark ? "text-white group-hover:text-purple-400" : "text-gray-900 group-hover:text-purple-600"}`}>
                      {testimonial.name}
                    </h4>
                    <p className={`font-semibold ${isDark ? "text-purple-400" : "text-purple-600"}`}>
                      {testimonial.role}
                    </p>
                    <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                      {testimonial.company}
                    </p>
                  </div>
                </div>
                <p className={`italic text-lg leading-relaxed mb-6 transition-colors duration-300 ${isDark ? "text-gray-300 group-hover:text-white" : "text-gray-700 group-hover:text-gray-900"}`}>
                  "{testimonial.text}"
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex text-yellow-400">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-2xl animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}>
                        ⭐
                      </span>
                    ))}
                  </div>
                  <div className={`text-sm font-semibold ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                    {testimonial.rating}.0/5.0
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

export default TestimonialsSection







