// "use client"

// import { useState, useRef, useEffect } from "react"
// import { useTranslation } from "react-i18next"
// import { useTheme } from "../contexts/ThemeContext"

// const Products = () => {
//   const { t } = useTranslation()
//   const { isDark } = useTheme()
//   const [visibleSections, setVisibleSections] = useState(new Set())
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
//   const sectionRefs = useRef([])

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             const section = entry.target.getAttribute("data-section")
//             if (section) {
//               setVisibleSections((prev) => new Set([...prev, section]))
//             }
//           }
//         })
//       },
//       { threshold: 0.1 },
//     )

//     sectionRefs.current.forEach((ref) => {
//       if (ref) observer.observe(ref)
//     })

//     const handleMouseMove = (e) => {
//       setMousePosition({ x: e.clientX, y: e.clientY })
//     }

//     window.addEventListener("mousemove", handleMouseMove)

//     return () => {
//       observer.disconnect()
//       window.removeEventListener("mousemove", handleMouseMove)
//     }
//   }, [])

//   const prohibitedItems = [
//     // {
//     //   title: "Магнитные продукты",
//     //   description: "Телефоны и другие устройства с магнитными компонентами",
//     //   icon: "📱",
//     //   gradient: isDark ? "from-red-600 to-pink-600" : "from-red-500 to-pink-500",
//     //   reasons: ["Влияние на другие грузы", "Проблемы с безопасностью", "Таможенные ограничения"],
//     //   severity: "Высокий риск",
//     // },
//     {
//       title: "Порошковые продукты",
//       description: "Любые товары в виде порошка или мелких частиц",
//       icon: "🧂",
//       gradient: isDark ? "from-orange-600 to-red-600" : "from-orange-500 to-red-500",
//       reasons: ["Риск рассыпания", "Проблемы идентификации", "Санитарные требования"],
//       severity: "Средний риск",
//     },
//     {
//       title: "Продукты питания",
//       description: "Еда, напитки и скоропортящиеся товары",
//       icon: "🍎",
//       gradient: isDark ? "from-green-600 to-emerald-600" : "from-green-500 to-emerald-500",
//       reasons: ["Срок годности", "Санитарный контроль", "Температурный режим"],
//       severity: "Высокий риск",
//     },
//     {
//       title: "Медицинские товары",
//       description: "Лекарства, линзы и медицинское оборудование",
//       icon: "💊",
//       gradient: isDark ? "from-blue-600 to-cyan-600" : "from-blue-500 to-cyan-500",
//       reasons: ["Лицензирование", "Специальное хранение", "Сертификация"],
//       severity: "Критический",
//     },
//     {
//       title: "Золото и серебро",
//       description: "Драгоценные металлы и изделия из них",
//       icon: "💰",
//       gradient: isDark ? "from-yellow-600 to-amber-600" : "from-yellow-500 to-amber-500",
//       reasons: ["Таможенное декларирование", "Специальные разрешения", "Высокая стоимость"],
//       severity: "Критический",
//     },
//     {
//       title: "Животные",
//       description: "Любые виды животных и живые организмы",
//       icon: "🐕",
//       gradient: isDark ? "from-purple-600 to-violet-600" : "from-purple-500 to-violet-500",
//       reasons: ["Ветеринарные требования", "Специальные условия", "Карантин"],
//       severity: "Запрещено",
//     },
//     // {
//     //   title: "Батареи и аккумуляторы",
//     //   description: "Литиевые батареи, аккумуляторы и электроника",
//     //   icon: "🔋",
//     //   gradient: isDark ? "from-indigo-600 to-blue-600" : "from-indigo-500 to-blue-500",
//     //   reasons: ["Пожароопасность", "Авиационные ограничения", "Специальная упаковка"],
//     //   severity: "Высокий риск",
//     // },
//     // {
//     //   title: "Жидкости",
//     //   description: "Все виды жидкостей включая косметику и химию",
//     //   icon: "🧴",
//     //   gradient: isDark ? "from-teal-600 to-cyan-600" : "from-teal-500 to-cyan-500",
//     //   reasons: ["Риск протечки", "Авиационные ограничения", "Специальная упаковка"],
//     //   severity: "Средний риск",
//     // },

//     {
//       title: "Мобильные устройства",
//       description: "Все мобильные устройства с встроеным сим-лотком",
//       icon: "📱",
//       gradient: isDark ? "from-teal-600 to-cyan-600" : "from-teal-500 to-cyan-500",
//       reasons: ["Риск протечки", "Авиационные ограничения", "Специальная упаковка"],
//       severity: "Высокий риск",
//     },

//     {
//       title: "Мобильные гаджеты и аксесуары",
//       description: "все аксесуары для смены внешних состовляущих",
//       icon: "📱",
//       gradient: isDark ? "from-teal-600 to-cyan-600" : "from-teal-500 to-cyan-500",
//       reasons: ["Риск протечки", "Авиационные ограничения", "Специальная упаковка"],
//       severity: "Средний риск",
//     }, 
//     {
//       title: "Все виды холодного оружия",
//       description: "Предмы приводяшие к сугубо-опастным ранениям",
//       icon: "🪚",
//       gradient: isDark ? "from-teal-600 to-cyan-600" : "from-teal-500 to-cyan-500",
//       reasons: ["Риск протечки", "Авиационные ограничения", "Специальная упаковка"],
//       severity: "Высокий риск",
//     },
//     {
//       title: "Военныек принадлежности",
//       description: "огнестрельное оружие и военная форма",
//       icon: "👮🏽‍♂️",
//       gradient: isDark ? "from-teal-600 to-cyan-600" : "from-teal-500 to-cyan-500",
//       reasons: ["Риск протечки", "Авиационные ограничения", "Специальная упаковка"],
//       severity: "Высокий риск",
//     },

//   ]

//   const allowedItems = [
//     {
//       title: "Текстиль и одежда",
//       description: "Одежда, ткани, постельное белье и текстильные изделия",
//       icon: "👕",
//       gradient: isDark ? "from-emerald-600 to-teal-600" : "from-emerald-500 to-teal-500",
//       benefits: ["Легкая доставка", "Минимальные ограничения", "Быстрая обработка"],
//       deliveryTime: "7-10 дней",
//       countries: ["🇹🇷", "🇨🇳", "🇷🇺"],
//     },
//     {
//       title: "Мебель и декор",
//       description: "Мебель, предметы интерьера и декоративные элементы",
//       icon: "🪑",
//       gradient: isDark ? "from-blue-600 to-indigo-600" : "from-blue-500 to-indigo-500",
//       benefits: ["Надежная упаковка", "Страхование", "Сборка на месте"],
//       deliveryTime: "10-15 дней",
//       countries: ["🇹🇷", "🇨🇳"],
//     },
//     {
//       title: "Обувь и аксессуары",
//       description: "Обувь, сумки, ремни и модные аксессуары",
//       icon: "👟",
//       gradient: isDark ? "from-pink-600 to-rose-600" : "from-pink-500 to-rose-500",
//       benefits: ["Сохранность формы", "Быстрая доставка", "Проверка качества"],
//       deliveryTime: "5-8 дней",
//       countries: ["🇹🇷", "🇷🇺"],
//     },
//     {
//       title: "Игрушки и товары для детей",
//       description: "Детские игрушки, развивающие товары и детская одежда",
//       icon: "🧸",
//       gradient: isDark ? "from-yellow-600 to-orange-600" : "from-yellow-500 to-orange-500",
//       benefits: ["Проверка безопасности", "Быстрая доставка", "Упаковка подарков"],
//       deliveryTime: "7-12 дней",
//       countries: ["🇨🇳", "🇹🇷"],
//     },
//     {
//       title: "Спортивные товары",
//       description: "Спортивная одежда, инвентарь и фитнес оборудование",
//       icon: "⚽",
//       gradient: isDark ? "from-green-600 to-lime-600" : "from-green-500 to-lime-500",
//       benefits: ["Специальная упаковка", "Страхование", "Проверка целостности"],
//       deliveryTime: "8-14 дней",
//       countries: ["🇹🇷", "🇨🇳", "🇷🇺"],
//     },
//     {
//       title: "Канцелярские товары",
//       description: "Офисные принадлежности, бумага и письменные товары",
//       icon: "📚",
//       gradient: isDark ? "from-purple-600 to-indigo-600" : "from-purple-500 to-indigo-500",
//       benefits: ["Экономичная доставка", "Консолидация", "Быстрая обработка"],
//       deliveryTime: "6-10 дней",
//       countries: ["🇨🇳", "🇷🇺"],
//     },
//   ]

//   const getSeverityColor = (severity) => {
//     const severityMap = {
//       Критический: isDark ? "text-red-400 bg-red-900/30" : "text-red-600 bg-red-100",
//       "Высокий риск": isDark ? "text-orange-400 bg-orange-900/30" : "text-orange-600 bg-orange-100",
//       "Средний риск": isDark ? "text-yellow-400 bg-yellow-900/30" : "text-yellow-600 bg-yellow-100",
//       Запрещено: isDark ? "text-purple-400 bg-purple-900/30" : "text-purple-600 bg-purple-100",
//     }
//     return severityMap[severity] || (isDark ? "text-gray-400 bg-gray-700" : "text-gray-600 bg-gray-100")
//   }

//   return (
//     <div className={`pt-16 transition-colors duration-300 overflow-x-hidden ${isDark ? "bg-gray-900" : "bg-white"}`}>
//       {/* Cursor follower */}
//       <div
//         className="fixed w-6 h-6 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full pointer-events-none z-50 opacity-30 transition-all duration-150 ease-out mix-blend-difference"
//         style={{
//           left: mousePosition.x - 12,
//           top: mousePosition.y - 12,
//           transform: "scale(1)",
//         }}
//       />

//       {/* Hero Section */}
//       <section
//         className={`relative py-24 overflow-hidden ${isDark ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" : "bg-gradient-to-br from-blue-600 via-purple-700 to-pink-800"}`}
//       >


//         <div className="flex justify-center ">
//            <h1  className={`pt-[40px] pb-[100px] text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-4 sm:mb-6 animate-slide-up leading-tight ${isDark ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500" : "text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-blue-700 to-purple-800"}`}>
//                 {t("nav.logo")}
//               </h1>
//         </div>
//         <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
//           <h1
//             className={`text-4xl sm:text-5xl md:text-7xl font-black mb-6 animate-slide-up leading-tight ${isDark ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500" : "text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-blue-300 to-purple-400"}`}
//           >
//             {t("products.title")}
//           </h1>
//           <p
//             className={`text-lg sm:text-2xl mb-8 animate-slide-up font-light ${isDark ? "text-gray-200" : "text-white"}`}
//             style={{ animationDelay: "0.3s" }}
//           >
//             {t("products.description")}
//           </p>
//         </div>
//       </section>

//       {/* Prohibited Items Section */}
//       <section
//         ref={(el) => (sectionRefs.current[0] = el)}
//         data-section="prohibited"
//         className={`py-24 relative overflow-hidden transition-colors duration-300 ${isDark ? "bg-gradient-to-br from-gray-900 to-red-900/20" : "bg-gradient-to-br from-red-50 to-pink-50"}`}
//       >
//         <div className="relative z-10 max-w-7xl mx-auto px-4">
//           <div className="text-center mb-20">
//             <h2
//               className={`text-4xl md:text-6xl font-black mb-8 ${
//                 visibleSections.has("prohibited") ? "animate-slide-up" : "opacity-0"
//               } ${isDark ? "text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-400" : "text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-pink-600"}`}
//             >
//               ❌ {t("products.prohibited.title")}
//             </h2>
//           </div>
//           <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
//             {prohibitedItems.map((item, index) => (
//               <div
//                 key={index}
//                 className={`group relative backdrop-blur-lg rounded-3xl overflow-hidden shadow-xl transform hover:scale-105 transition-all duration-500 ${
//                   visibleSections.has("prohibited") ? "animate-zoom-in" : "opacity-0"
//                 } ${isDark ? "bg-gray-800/80 border border-red-700/50" : "bg-white/80 border border-red-200/50"}`}
//                 style={{ animationDelay: `${index * 0.1}s` }}
//               >
//                 <div className="relative p-4 md:p-6">
//                   <div
//                     className={`w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center text-2xl md:text-3xl transform group-hover:scale-110 transition-all duration-300 shadow-lg`}
//                   >
//                     {item.icon}
//                   </div>
//                   <h3
//                     className={`text-lg md:text-xl font-black mb-2 md:mb-3 text-center ${isDark ? "text-white" : "text-gray-900"}`}
//                   >
//                     {item.title}
//                   </h3>
//                   <p
//                     className={`text-xs md:text-sm mb-3 md:mb-4 text-center ${isDark ? "text-gray-300" : "text-gray-600"}`}
//                   >
//                     {item.description}
//                   </p>
//                   <div
//                     className={`inline-block px-2 md:px-3 py-1 rounded-full text-xs font-bold mb-3 ${getSeverityColor(item.severity)}`}
//                   >
//                     {item.severity}
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Allowed Items Section */}
//       {/* <section
//         ref={(el) => (sectionRefs.current[1] = el)}
//         data-section="allowed"
//         className={`py-24 relative overflow-hidden transition-colors duration-300 ${isDark ? "bg-gradient-to-br from-gray-900 to-green-900/20" : "bg-gradient-to-br from-green-50 to-emerald-50"}`}
//       >
//         <div className="relative z-10 max-w-7xl mx-auto px-4">
//           <div className="text-center mb-20">
//             <h2
//               className={`text-4xl md:text-6xl font-black mb-8 ${
//                 visibleSections.has("allowed") ? "animate-slide-up" : "opacity-0"
//               } ${isDark ? "text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400" : "text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600"}`}
//             >
//               ✅ {t("products.allowed.title")}
//             </h2>
//           </div>
//           <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
//             {allowedItems.map((item, index) => (
//               <div
//                 key={index}
//                 className={`group relative backdrop-blur-lg rounded-3xl overflow-hidden shadow-xl transform hover:scale-105 transition-all duration-500 ${
//                   visibleSections.has("allowed") ? "animate-zoom-in" : "opacity-0"
//                 } ${isDark ? "bg-gray-800/80 border border-green-700/50" : "bg-white/80 border border-green-200/50"}`}
//                 style={{ animationDelay: `${index * 0.1}s` }}
//               >
//                 <div className="relative p-4 md:p-6">
//                   <div
//                     className={`w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center text-2xl md:text-3xl transform group-hover:scale-110 transition-all duration-300 shadow-lg`}
//                   >
//                     {item.icon}
//                   </div>
//                   <h3
//                     className={`text-lg md:text-xl font-black mb-2 md:mb-3 text-center ${isDark ? "text-white" : "text-gray-900"}`}
//                   >
//                     {item.title}
//                   </h3>
//                   <p
//                     className={`text-xs md:text-sm mb-3 md:mb-4 text-center ${isDark ? "text-gray-300" : "text-gray-600"}`}
//                   >
//                     {item.description}
//                   </p>
//                   <div className="flex justify-center gap-1 mb-3">
//                     {item.countries.map((flag, idx) => (
//                       <span key={idx} className="text-xl hover:scale-125 transition-transform duration-200">
//                         {flag}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section> */}
//     </div>
//   )
// }

// export default Products



"use client"

import { useState, useRef, useEffect } from "react"
import { useTranslation } from "react-i18next"
import { useTheme } from "../contexts/ThemeContext"

const Products = () => {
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

  const prohibitedItems = [
    {
      title: t('products.items.prohibited.powderProducts.title'),
      description: t('products.items.prohibited.powderProducts.description'),
      icon: "🧂",
      gradient: isDark ? "from-orange-600 to-red-600" : "from-orange-500 to-red-500",
      reasons: t('products.items.prohibited.powderProducts.reasons', { returnObjects: true }),
      severity: t('products.items.prohibited.powderProducts.severity'),
    },
    {
      title: t('products.items.prohibited.food.title'),
      description: t('products.items.prohibited.food.description'),
      icon: "🍎",
      gradient: isDark ? "from-green-600 to-emerald-600" : "from-green-500 to-emerald-500",
      reasons: t('products.items.prohibited.food.reasons', { returnObjects: true }),
      severity: t('products.items.prohibited.food.severity'),
    },
    {
      title: t('products.items.prohibited.medical.title'),
      description: t('products.items.prohibited.medical.description'),
      icon: "💊",
      gradient: isDark ? "from-blue-600 to-cyan-600" : "from-blue-500 to-cyan-500",
      reasons: t('products.items.prohibited.medical.reasons', { returnObjects: true }),
      severity: t('products.items.prohibited.medical.severity'),
    },
    {
      title: t('products.items.prohibited.precious.title'),
      description: t('products.items.prohibited.precious.description'),
      icon: "💰",
      gradient: isDark ? "from-yellow-600 to-amber-600" : "from-yellow-500 to-amber-500",
      reasons: t('products.items.prohibited.precious.reasons', { returnObjects: true }),
      severity: t('products.items.prohibited.precious.severity'),
    },
    {
      title: t('products.items.prohibited.animals.title'),
      description: t('products.items.prohibited.animals.description'),
      icon: "🐕",
      gradient: isDark ? "from-purple-600 to-violet-600" : "from-purple-500 to-violet-500",
      reasons: t('products.items.prohibited.animals.reasons', { returnObjects: true }),
      severity: t('products.items.prohibited.animals.severity'),
    },
    {
      title: t('products.items.prohibited.mobileDevices.title'),
      description: t('products.items.prohibited.mobileDevices.description'),
      icon: "📱",
      gradient: isDark ? "from-teal-600 to-cyan-600" : "from-teal-500 to-cyan-500",
      reasons: t('products.items.prohibited.mobileDevices.reasons', { returnObjects: true }),
      severity: t('products.items.prohibited.mobileDevices.severity'),
    },
    {
      title: t('products.items.prohibited.mobileAccessories.title'),
      description: t('products.items.prohibited.mobileAccessories.description'),
      icon: "📱",
      gradient: isDark ? "from-teal-600 to-cyan-600" : "from-teal-500 to-cyan-500",
      reasons: t('products.items.prohibited.mobileAccessories.reasons', { returnObjects: true }),
      severity: t('products.items.prohibited.mobileAccessories.severity'),
    }, 
    {
      title: t('products.items.prohibited.coldWeapons.title'),
      description: t('products.items.prohibited.coldWeapons.description'),
      icon: "🪚",
      gradient: isDark ? "from-teal-600 to-cyan-600" : "from-teal-500 to-cyan-500",
      reasons: t('products.items.prohibited.coldWeapons.reasons', { returnObjects: true }),
      severity: t('products.items.prohibited.coldWeapons.severity'),
    },
    {
      title: t('products.items.prohibited.military.title'),
      description: t('products.items.prohibited.military.description'),
      icon: "👮🏽‍♂️",
      gradient: isDark ? "from-teal-600 to-cyan-600" : "from-teal-500 to-cyan-500",
      reasons: t('products.items.prohibited.military.reasons', { returnObjects: true }),
      severity: t('products.items.prohibited.military.severity'),
    },
  ]

  const allowedItems = [
    {
      title: t('products.items.allowed.textiles.title'),
      description: t('products.items.allowed.textiles.description'),
      icon: "👕",
      gradient: isDark ? "from-emerald-600 to-teal-600" : "from-emerald-500 to-teal-500",
      benefits: t('products.items.allowed.textiles.benefits', { returnObjects: true }),
      deliveryTime: t('products.items.allowed.textiles.deliveryTime'),
      countries: ["🇹🇷", "🇨🇳", "🇷🇺"],
    },
    {
      title: t('products.items.allowed.furniture.title'),
      description: t('products.items.allowed.furniture.description'),
      icon: "🪑",
      gradient: isDark ? "from-blue-600 to-indigo-600" : "from-blue-500 to-indigo-500",
      benefits: t('products.items.allowed.furniture.benefits', { returnObjects: true }),
      deliveryTime: t('products.items.allowed.furniture.deliveryTime'),
      countries: ["🇹🇷", "🇨🇳"],
    },
    {
      title: t('products.items.allowed.shoes.title'),
      description: t('products.items.allowed.shoes.description'),
      icon: "👟",
      gradient: isDark ? "from-pink-600 to-rose-600" : "from-pink-500 to-rose-500",
      benefits: t('products.items.allowed.shoes.benefits', { returnObjects: true }),
      deliveryTime: t('products.items.allowed.shoes.deliveryTime'),
      countries: ["🇹🇷", "🇷🇺"],
    },
    {
      title: t('products.items.allowed.toys.title'),
      description: t('products.items.allowed.toys.description'),
      icon: "🧸",
      gradient: isDark ? "from-yellow-600 to-orange-600" : "from-yellow-500 to-orange-500",
      benefits: t('products.items.allowed.toys.benefits', { returnObjects: true }),
      deliveryTime: t('products.items.allowed.toys.deliveryTime'),
      countries: ["🇨🇳", "🇹🇷"],
    },
    {
      title: t('products.items.allowed.sports.title'),
      description: t('products.items.allowed.sports.description'),
      icon: "⚽",
      gradient: isDark ? "from-green-600 to-lime-600" : "from-green-500 to-lime-500",
      benefits: t('products.items.allowed.sports.benefits', { returnObjects: true }),
      deliveryTime: t('products.items.allowed.sports.deliveryTime'),
      countries: ["🇹🇷", "🇨🇳", "🇷🇺"],
    },
    {
      title: t('products.items.allowed.stationery.title'),
      description: t('products.items.allowed.stationery.description'),
      icon: "📚",
      gradient: isDark ? "from-purple-600 to-indigo-600" : "from-purple-500 to-indigo-500",
      benefits: t('products.items.allowed.stationery.benefits', { returnObjects: true }),
      deliveryTime: t('products.items.allowed.stationery.deliveryTime'),
      countries: ["🇨🇳", "🇷🇺"],
    },
  ]

  const getSeverityColor = (severity) => {
    const severityMap = {
      [t('products.items.prohibited.medical.severity')]: isDark ? "text-red-400 bg-red-900/30" : "text-red-600 bg-red-100",
      [t('products.items.prohibited.food.severity')]: isDark ? "text-orange-400 bg-orange-900/30" : "text-orange-600 bg-orange-100",
      [t('products.items.prohibited.powderProducts.severity')]: isDark ? "text-yellow-400 bg-yellow-900/30" : "text-yellow-600 bg-yellow-100",
      [t('products.items.prohibited.animals.severity')]: isDark ? "text-purple-400 bg-purple-900/30" : "text-purple-600 bg-purple-100",
    }
    return severityMap[severity] || (isDark ? "text-gray-400 bg-gray-700" : "text-gray-600 bg-gray-100")
  }

  return (
    <div className={`pt-16 transition-colors duration-300 overflow-x-hidden ${isDark ? "bg-gray-900" : "bg-white"}`}>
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
      <section
        className={`relative py-24 overflow-hidden ${isDark ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" : "bg-gradient-to-br from-blue-600 via-purple-700 to-pink-800"}`}
      >
        <div className="flex justify-center ">
           <h1  className={`pt-[40px] pb-[100px] text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-4 sm:mb-6 animate-slide-up leading-tight ${isDark ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500" : "text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-blue-700 to-purple-800"}`}>
                {t("nav.logo")}
              </h1>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1
            className={`text-4xl sm:text-5xl md:text-7xl font-black mb-6 animate-slide-up leading-tight ${isDark ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500" : "text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-blue-300 to-purple-400"}`}
          >
            {t("products.title")}
          </h1>
          <p
            className={`text-lg sm:text-2xl mb-8 animate-slide-up font-light ${isDark ? "text-gray-200" : "text-white"}`}
            style={{ animationDelay: "0.3s" }}
          >
            {t("products.description")}
          </p>
        </div>
      </section>

      {/* Prohibited Items Section */}
      <section
        ref={(el) => (sectionRefs.current[0] = el)}
        data-section="prohibited"
        className={`py-24 relative overflow-hidden transition-colors duration-300 ${isDark ? "bg-gradient-to-br from-gray-900 to-red-900/20" : "bg-gradient-to-br from-red-50 to-pink-50"}`}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2
              className={`text-4xl md:text-6xl font-black mb-8 ${
                visibleSections.has("prohibited") ? "animate-slide-up" : "opacity-0"
              } ${isDark ? "text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-400" : "text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-pink-600"}`}
            >
              ❌ {t("products.prohibited.title")}
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {prohibitedItems.map((item, index) => (
              <div
                key={index}
                className={`group relative backdrop-blur-lg rounded-3xl overflow-hidden shadow-xl transform hover:scale-105 transition-all duration-500 ${
                  visibleSections.has("prohibited") ? "animate-zoom-in" : "opacity-0"
                } ${isDark ? "bg-gray-800/80 border border-red-700/50" : "bg-white/80 border border-red-200/50"}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative p-4 md:p-6">
                  <div
                    className={`w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center text-2xl md:text-3xl transform group-hover:scale-110 transition-all duration-300 shadow-lg`}
                  >
                    {item.icon}
                  </div>
                  <h3
                    className={`text-lg md:text-xl font-black mb-2 md:mb-3 text-center ${isDark ? "text-white" : "text-gray-900"}`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`text-xs md:text-sm mb-3 md:mb-4 text-center ${isDark ? "text-gray-300" : "text-gray-600"}`}
                  >
                    {item.description}
                  </p>
                  <div
                    className={`inline-block px-2 md:px-3 py-1 rounded-full text-xs font-bold mb-3 ${getSeverityColor(item.severity)}`}
                  >
                    {item.severity}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Allowed Items Section */}
      {/* <section
        ref={(el) => (sectionRefs.current[1] = el)}
        data-section="allowed"
        className={`py-24 relative overflow-hidden transition-colors duration-300 ${isDark ? "bg-gradient-to-br from-gray-900 to-green-900/20" : "bg-gradient-to-br from-green-50 to-emerald-50"}`}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2
              className={`text-4xl md:text-6xl font-black mb-8 ${
                visibleSections.has("allowed") ? "animate-slide-up" : "opacity-0"
              } ${isDark ? "text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400" : "text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600"}`}
            >
              ✅ {t("products.allowed.title")}
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {allowedItems.map((item, index) => (
              <div
                key={index}
                className={`group relative backdrop-blur-lg rounded-3xl overflow-hidden shadow-xl transform hover:scale-105 transition-all duration-500 ${
                  visibleSections.has("allowed") ? "animate-zoom-in" : "opacity-0"
                } ${isDark ? "bg-gray-800/80 border border-green-700/50" : "bg-white/80 border border-green-200/50"}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative p-4 md:p-6">
                  <div
                    className={`w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center text-2xl md:text-3xl transform group-hover:scale-110 transition-all duration-300 shadow-lg`}
                  >
                    {item.icon}
                  </div>
                  <h3
                    className={`text-lg md:text-xl font-black mb-2 md:mb-3 text-center ${isDark ? "text-white" : "text-gray-900"}`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`text-xs md:text-sm mb-3 md:mb-4 text-center ${isDark ? "text-gray-300" : "text-gray-600"}`}
                  >
                    {item.description}
                  </p>
                  <div className="flex justify-center gap-1 mb-3">
                    {item.countries.map((flag, idx) => (
                      <span key={idx} className="text-xl hover:scale-125 transition-transform duration-200">
                        {flag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}
    </div>
  )
}

export default Products