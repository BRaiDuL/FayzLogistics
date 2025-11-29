// "use client"

// import { useState } from "react"
// import { useTranslation } from "react-i18next"
// import { useAdmin } from "../contexts/AdminContext"
// import { useAuth } from "../contexts/AuthContext"

// const AdminPanel = () => {
//   const { t } = useTranslation()
//   const { adminData, updateAdminData } = useAdmin()
//   const { user, logout } = useAuth()
//   const [activeTab, setActiveTab] = useState("pricing")
//   const [hasChanges, setHasChanges] = useState(false)

//   const countries = ["turkey", "russia", "china"]

//   const tabs = [
//     { id: "pricing", name: t("admin.tabs.pricing"), icon: "💰" },
//     { id: "statistics", name: t("admin.tabs.statistics"), icon: "📊" },
//     { id: "orders", name: t("admin.tabs.orders"), icon: "📦" },
//     { id: "analytics", name: t("admin.tabs.analytics"), icon: "📈" },
//     { id: "clients", name: t("admin.tabs.clients"), icon: "👥" },
//     { id: "settings", name: t("admin.tabs.settings"), icon: "⚙️" },
//   ]

//   const handleDataChange = (country, field, value) => {
//     const updatedData = {
//       ...adminData,
//       [country]: {
//         ...adminData[country],
//         [field]: value,
//       },
//     }
//     updateAdminData(updatedData)
//     setHasChanges(true)
//   }

//   const handleDeliveryTypeChange = (country, index, field, value) => {
//     const updatedDeliveryTypes = [...(adminData[country]?.deliveryTypes || [])]
//     updatedDeliveryTypes[index] = {
//       ...updatedDeliveryTypes[index],
//       [field]: value,
//     }
//     handleDataChange(country, "deliveryTypes", updatedDeliveryTypes)
//   }

//   const addDeliveryType = (country) => {
//     const newDeliveryType = {
//       id: Date.now().toString(),
//       method: "airplane",
//       price: 1.0,
//       deliveryTime: "7-10 days",
//       description: "New delivery method",
//     }
//     const currentTypes = adminData[country]?.deliveryTypes || []
//     handleDataChange(country, "deliveryTypes", [...currentTypes, newDeliveryType])
//   }

//   const removeDeliveryType = (country, index) => {
//     const updatedTypes = [...(adminData[country]?.deliveryTypes || [])]
//     updatedTypes.splice(index, 1)
//     handleDataChange(country, "deliveryTypes", updatedTypes)
//   }

//   const saveAllChanges = () => {
//     // In a real app, this would save to a backend
//     setHasChanges(false)
//     alert("All changes saved successfully!")
//   }

//   const getCountryData = (country) => {
//     return (
//       adminData[country] || {
//         basePricePerKg: 5.0,
//         minWeight: 1,
//         maxWeight: 1000,
//         totalOrders: 0,
//         activeOrders: 0,
//         completedOrders: 0,
//         avgDeliveryTime: 7,
//         rating: 5.0,
//         deliveryTypes: [
//           {
//             id: "1",
//             method: "airplane",
//             price: 1.0,
//             deliveryTime: "7-10 days",
//             description: "Fast air delivery",
//           },
//         ],
//       }
//     )
//   }

//   const renderPricingTab = () => (
//     <div className="space-y-8">
//       {countries.map((country) => {
//         const data = getCountryData(country)
//         const countryName = t(`countries.${country}.name`)

//         return (
//           <div
//             key={country}
//             className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
//           >
//             <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
//               <span className="mr-3">
//                 {country === "turkey" && "🇹🇷"}
//                 {country === "russia" && "🇷🇺"}
//                 {country === "china" && "🇨🇳"}
//               </span>
//               {countryName}
//             </h3>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                   {t("countriesInfo.pricePerKg")} ($)
//                 </label>
//                 <input
//                   type="number"
//                   step="0.01"
//                   value={data.basePricePerKg}
//                   onChange={(e) => handleDataChange(country, "basePricePerKg", Number.parseFloat(e.target.value))}
//                   className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                   {t("countriesInfo.minWeight")} (kg)
//                 </label>
//                 <input
//                   type="number"
//                   value={data.minWeight}
//                   onChange={(e) => handleDataChange(country, "minWeight", Number.parseInt(e.target.value))}
//                   className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                   {t("countriesInfo.maxWeight")} (kg)
//                 </label>
//                 <input
//                   type="number"
//                   value={data.maxWeight}
//                   onChange={(e) => handleDataChange(country, "maxWeight", Number.parseInt(e.target.value))}
//                   className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
//                 />
//               </div>
//             </div>

//             <div className="mb-6">
//               <div className="flex items-center justify-between mb-4">
//                 <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
//                   {t("countriesInfo.deliveryMethod")}
//                 </h4>
//                 <button
//                   onClick={() => addDeliveryType(country)}
//                   className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
//                 >
//                   {t("admin.addDeliveryType")}
//                 </button>
//               </div>

//               <div className="space-y-4">
//                 {data.deliveryTypes?.map((delivery, index) => (
//                   <div
//                     key={delivery.id}
//                     className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600"
//                   >
//                     <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
//                           Method
//                         </label>
//                         <select
//                           value={delivery.method}
//                           onChange={(e) => handleDeliveryTypeChange(country, index, "method", e.target.value)}
//                           className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
//                         >
//                           <option value="airplane">✈️ Airplane</option>
//                           <option value="ship">🚢 Ship</option>
//                           <option value="truck">🚛 Truck</option>
//                           <option value="train">🚂 Train</option>
//                         </select>
//                       </div>

//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
//                           Price ($)
//                         </label>
//                         <input
//                           type="number"
//                           step="0.01"
//                           value={delivery.price}
//                           onChange={(e) =>
//                             handleDeliveryTypeChange(country, index, "price", Number.parseFloat(e.target.value))
//                           }
//                           className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
//                         />
//                       </div>

//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
//                           Delivery Time
//                         </label>
//                         <input
//                           type="text"
//                           value={delivery.deliveryTime}
//                           onChange={(e) => handleDeliveryTypeChange(country, index, "deliveryTime", e.target.value)}
//                           className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
//                         />
//                       </div>

//                       <div className="flex items-end">
//                         <button
//                           onClick={() => removeDeliveryType(country, index)}
//                           className="w-full bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
//                         >
//                           {t("admin.removeDeliveryType")}
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         )
//       })}
//     </div>
//   )

//   const renderStatisticsTab = () => (
//     <div className="space-y-8">
//       {countries.map((country) => {
//         const data = getCountryData(country)
//         const countryName = t(`countries.${country}.name`)

//         return (
//           <div
//             key={country}
//             className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
//           >
//             <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
//               <span className="mr-3">
//                 {country === "turkey" && "🇹🇷"}
//                 {country === "russia" && "🇷🇺"}
//                 {country === "china" && "🇨🇳"}
//               </span>
//               {countryName} - {t("admin.tabs.statistics")}
//             </h3>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                   {t("countriesInfo.totalOrders")}
//                 </label>
//                 <input
//                   type="number"
//                   value={data.totalOrders}
//                   onChange={(e) => handleDataChange(country, "totalOrders", Number.parseInt(e.target.value))}
//                   className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                   {t("countriesInfo.activeOrders")}
//                 </label>
//                 <input
//                   type="number"
//                   value={data.activeOrders}
//                   onChange={(e) => handleDataChange(country, "activeOrders", Number.parseInt(e.target.value))}
//                   className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                   {t("countriesInfo.completedOrders")}
//                 </label>
//                 <input
//                   type="number"
//                   value={data.completedOrders}
//                   onChange={(e) => handleDataChange(country, "completedOrders", Number.parseInt(e.target.value))}
//                   className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
//                 />
//               </div>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                   {t("countriesInfo.deliveryTime")} ({t("countriesInfo.days")})
//                 </label>
//                 <input
//                   type="number"
//                   value={data.avgDeliveryTime}
//                   onChange={(e) => handleDataChange(country, "avgDeliveryTime", Number.parseInt(e.target.value))}
//                   className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                   {t("countriesInfo.rating")} (1-5)
//                 </label>
//                 <input
//                   type="number"
//                   step="0.1"
//                   min="1"
//                   max="5"
//                   value={data.rating}
//                   onChange={(e) => handleDataChange(country, "rating", Number.parseFloat(e.target.value))}
//                   className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
//                 />
//               </div>
//             </div>
//           </div>
//         )
//       })}
//     </div>
//   )

//   const renderPlaceholderTab = (tabName, icon) => (
//     <div className="text-center py-16">
//       <div className="text-8xl mb-6">{icon}</div>
//       <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{tabName}</h3>
//       <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
//         This section is under development. More features will be added soon.
//       </p>
//     </div>
//   )

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-navy-50 via-white to-sky-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pt-20">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Header */}
//         <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 mb-8 border border-white/30 shadow-2xl">
//           <div className="flex items-center justify-between">
//             <div>
//               <h1 className="text-4xl font-bold text-navy-900 dark:text-white mb-2">🛠️ {t("admin.dashboard")}</h1>
//               <p className="text-xl text-gray-600 dark:text-gray-300">
//                 {t("auth.welcome")}, {user?.name}! 👋
//               </p>
//               <p className="text-gray-500 dark:text-gray-400 mt-2">{t("admin.managementSystem")}</p>
//             </div>
//             <div className="flex items-center space-x-4">
//               {hasChanges && (
//                 <button
//                   onClick={saveAllChanges}
//                   className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
//                 >
//                   💾 {t("admin.saveChanges")}
//                 </button>
//               )}
//               <button
//                 onClick={logout}
//                 className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
//               >
//                 🚪 {t("auth.logout")}
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Tabs */}
//         <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl border border-white/30 shadow-2xl overflow-hidden">
//           <div className="border-b border-gray-200 dark:border-gray-700">
//             <nav className="flex space-x-8 px-8 py-4 overflow-x-auto">
//               {tabs.map((tab) => (
//                 <button
//                   key={tab.id}
//                   onClick={() => setActiveTab(tab.id)}
//                   className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 whitespace-nowrap ${
//                     activeTab === tab.id
//                       ? "bg-navy-600 text-white shadow-lg transform scale-105"
//                       : "text-gray-600 dark:text-gray-300 hover:text-navy-600 dark:hover:text-sky-400 hover:bg-gray-100 dark:hover:bg-gray-700"
//                   }`}
//                 >
//                   <span className="text-lg">{tab.icon}</span>
//                   <span>{tab.name}</span>
//                 </button>
//               ))}
//             </nav>
//           </div>

//           <div className="p-8">
//             {activeTab === "pricing" && renderPricingTab()}
//             {activeTab === "statistics" && renderStatisticsTab()}
//             {activeTab === "orders" && renderPlaceholderTab(t("admin.tabs.orders"), "📦")}
//             {activeTab === "analytics" && renderPlaceholderTab(t("admin.tabs.analytics"), "📈")}
//             {activeTab === "clients" && renderPlaceholderTab(t("admin.tabs.clients"), "👥")}
//             {activeTab === "settings" && renderPlaceholderTab(t("admin.tabs.settings"), "⚙️")}
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default AdminPanel


"use client"

import { useState, useEffect } from "react"
import { useAdmin } from "../contexts/AdminContext"

const AdminPanel = () => {
  const { adminData, updateCountryData, addDeliveryType, removeDeliveryType } = useAdmin()
  const [activeCountry, setActiveCountry] = useState("turkey")
  const [activeTab, setActiveTab] = useState("pricing")
  const [orders, setOrders] = useState([])
  const [analytics, setAnalytics] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    activeClients: 0,
    avgDeliveryTime: 0,
  })

  const countries = [
    { id: "turkey", name: "Turkey", flag: "🇹🇷" },
    { id: "russia", name: "Russia", flag: "🇷🇺" },
    { id: "china", name: "China", flag: "🇨🇳" },
  ]

  const deliveryMethods = [
    { id: "airplane", name: "Airplane", icon: "✈️" },
    { id: "ship", name: "Ship", icon: "🚢" },
    { id: "truck", name: "Truck", icon: "🚛" },
    { id: "train", name: "Train", icon: "🚂" },
  ]

  const tabs = [
    { id: "pricing", name: "Pricing & Delivery", icon: "💰" },
    { id: "statistics", name: "Country Statistics", icon: "📈" },
    { id: "orders", name: "Orders Management", icon: "📦" },
    { id: "analytics", name: "Analytics", icon: "📊" },
    { id: "clients", name: "Client Management", icon: "👥" },
    { id: "settings", name: "System Settings", icon: "⚙️" },
  ]

  useEffect(() => {
    // Simulate loading orders and analytics
    const mockOrders = [
      {
        id: "ORD-001",
        client: "Иван Петров",
        country: "turkey",
        weight: 25,
        status: "В пути",
        date: "2024-01-15",
        total: 125.5,
        trackingNumber: "TRK123456789",
      },
      {
        id: "ORD-002",
        client: "Мария Сидорова",
        country: "china",
        weight: 15,
        status: "Доставлен",
        date: "2024-01-14",
        total: 89.3,
        trackingNumber: "TRK987654321",
      },
      {
        id: "ORD-003",
        client: "Алексей Козлов",
        country: "russia",
        weight: 40,
        status: "Обработка",
        date: "2024-01-16",
        total: 200.75,
        trackingNumber: "TRK456789123",
      },
    ]

    setOrders(mockOrders)
    setAnalytics({
      totalOrders: 1247,
      totalRevenue: 125430.5,
      activeClients: 342,
      avgDeliveryTime: 8.5,
    })
  }, [])

  const handleCountryDataUpdate = (field, value) => {
    updateCountryData(activeCountry, field, value)
  }

  const handleDeliveryTypeUpdate = (typeId, field, value) => {
    const currentData = adminData[activeCountry]
    const updatedTypes = currentData.deliveryTypes.map((type) =>
      type.id === typeId ? { ...type, [field]: value } : type,
    )
    updateCountryData(activeCountry, "deliveryTypes", updatedTypes)
  }

  const handleAddDeliveryType = () => {
    const newType = {
      id: Date.now().toString(),
      method: "airplane",
      price: 0,
      deliveryTime: "",
      description: "",
    }
    addDeliveryType(activeCountry, newType)
  }

  const getStatusColor = (status) => {
    const statusColors = {
      "В пути": "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300",
      Доставлен: "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300",
      Обработка: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300",
      Отменен: "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300",
    }
    return statusColors[status] || "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300"
  }

  const renderStatisticsTab = () => (
    <div className="space-y-6">
      <div className="mb-6">
        <div className="flex space-x-1 bg-gray-200 dark:bg-gray-700 rounded-lg p-1">
          {countries.map((country) => (
            <button
              key={country.id}
              onClick={() => setActiveCountry(country.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
                activeCountry === country.id
                  ? "bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow"
                  : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              <span className="text-xl">{country.flag}</span>
              {country.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Statistics Management */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
            <span className="text-2xl">{countries.find((c) => c.id === activeCountry)?.flag}</span>
            Статистика заказов
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                Общее количество заказов
              </label>
              <input
                type="number"
                value={adminData[activeCountry]?.totalOrders || 0}
                onChange={(e) => handleCountryDataUpdate("totalOrders", Number.parseInt(e.target.value))}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 dark:focus:ring-sky-400 focus:border-transparent"
                placeholder="Общее количество заказов"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Активные заказы</label>
              <input
                type="number"
                value={adminData[activeCountry]?.activeOrders || 0}
                onChange={(e) => handleCountryDataUpdate("activeOrders", Number.parseInt(e.target.value))}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 dark:focus:ring-sky-400 focus:border-transparent"
                placeholder="Активные заказы"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                Завершенные заказы
              </label>
              <input
                type="number"
                value={adminData[activeCountry]?.completedOrders || 0}
                onChange={(e) => handleCountryDataUpdate("completedOrders", Number.parseInt(e.target.value))}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 dark:focus:ring-sky-400 focus:border-transparent"
                placeholder="Завершенные заказы"
              />
            </div>
          </div>
        </div>

        {/* Weight and Time Management */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Ограничения и время</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                Максимальный вес (кг)
              </label>
              <input
                type="number"
                value={adminData[activeCountry]?.maxWeight || 1000}
                onChange={(e) => handleCountryDataUpdate("maxWeight", Number.parseInt(e.target.value))}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 dark:focus:ring-sky-400 focus:border-transparent"
                placeholder="Максимальный вес"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                Среднее время доставки (дни)
              </label>
              <input
                type="number"
                value={adminData[activeCountry]?.avgDeliveryTime || 7}
                onChange={(e) => handleCountryDataUpdate("avgDeliveryTime", Number.parseInt(e.target.value))}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 dark:focus:ring-sky-400 focus:border-transparent"
                placeholder="Среднее время доставки"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Рейтинг (1-5)</label>
              <input
                type="number"
                step="0.1"
                min="1"
                max="5"
                value={adminData[activeCountry]?.rating || 5.0}
                onChange={(e) => handleCountryDataUpdate("rating", Number.parseFloat(e.target.value))}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 dark:focus:ring-sky-400 focus:border-transparent"
                placeholder="Рейтинг"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderPricingTab = () => (
    <div className="space-y-6">
      <div className="mb-6">
        <div className="flex space-x-1 bg-gray-200 dark:bg-gray-700 rounded-lg p-1">
          {countries.map((country) => (
            <button
              key={country.id}
              onClick={() => setActiveCountry(country.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
                activeCountry === country.id
                  ? "bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow"
                  : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              <span className="text-xl">{country.flag}</span>
              {country.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Basic Information */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
            <span className="text-2xl">{countries.find((c) => c.id === activeCountry)?.flag}</span>
            Basic Information
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                Base Price per KG ($)
              </label>
              <input
                type="number"
                step="0.01"
                value={adminData[activeCountry]?.basePricePerKg || 0}
                onChange={(e) => handleCountryDataUpdate("basePricePerKg", Number.parseFloat(e.target.value))}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 dark:focus:ring-sky-400 focus:border-transparent"
                placeholder="Enter base price per kg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                Minimum Weight (KG)
              </label>
              <input
                type="number"
                value={adminData[activeCountry]?.minWeight || 0}
                onChange={(e) => handleCountryDataUpdate("minWeight", Number.parseInt(e.target.value))}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 dark:focus:ring-sky-400 focus:border-transparent"
                placeholder="Enter minimum weight"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Currency</label>
              <select
                value={adminData[activeCountry]?.currency || "USD"}
                onChange={(e) => handleCountryDataUpdate("currency", e.target.value)}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 dark:focus:ring-sky-400 focus:border-transparent"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="RUB">RUB (₽)</option>
                <option value="UZS">UZS (so'm)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Additional Fees */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Additional Fees</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Customs Fee ($)</label>
              <input
                type="number"
                step="0.01"
                value={adminData[activeCountry]?.customsFee || 0}
                onChange={(e) => handleCountryDataUpdate("customsFee", Number.parseFloat(e.target.value))}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 dark:focus:ring-sky-400 focus:border-transparent"
                placeholder="Enter customs fee"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                Insurance Fee (%)
              </label>
              <input
                type="number"
                step="0.1"
                value={adminData[activeCountry]?.insuranceFee || 0}
                onChange={(e) => handleCountryDataUpdate("insuranceFee", Number.parseFloat(e.target.value))}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 dark:focus:ring-sky-400 focus:border-transparent"
                placeholder="Enter insurance percentage"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                Handling Fee ($)
              </label>
              <input
                type="number"
                step="0.01"
                value={adminData[activeCountry]?.handlingFee || 0}
                onChange={(e) => handleCountryDataUpdate("handlingFee", Number.parseFloat(e.target.value))}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 dark:focus:ring-sky-400 focus:border-transparent"
                placeholder="Enter handling fee"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Delivery Types */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">Delivery Types</h3>
          <button
            onClick={handleAddDeliveryType}
            className="bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <span>+</span>
            Add Delivery Type
          </button>
        </div>
        <div className="space-y-4">
          {adminData[activeCountry]?.deliveryTypes?.map((deliveryType) => (
            <div
              key={deliveryType.id}
              className="border border-gray-200 dark:border-gray-600 rounded-lg p-4 bg-gray-50 dark:bg-gray-700/50"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Delivery Method
                  </label>
                  <select
                    value={deliveryType.method}
                    onChange={(e) => handleDeliveryTypeUpdate(deliveryType.id, "method", e.target.value)}
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 dark:focus:ring-sky-400 focus:border-transparent"
                  >
                    {deliveryMethods.map((method) => (
                      <option key={method.id} value={method.id}>
                        {method.icon} {method.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Price Multiplier
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={deliveryType.price}
                    onChange={(e) =>
                      handleDeliveryTypeUpdate(deliveryType.id, "price", Number.parseFloat(e.target.value))
                    }
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 dark:focus:ring-sky-400 focus:border-transparent"
                    placeholder="1.0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Delivery Time
                  </label>
                  <input
                    value={deliveryType.deliveryTime}
                    onChange={(e) => handleDeliveryTypeUpdate(deliveryType.id, "deliveryTime", e.target.value)}
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 dark:focus:ring-sky-400 focus:border-transparent"
                    placeholder="5-7 days"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    onClick={() => removeDeliveryType(activeCountry, deliveryType.id)}
                    className="bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors w-full"
                  >
                    <span>🗑️</span>
                    Remove
                  </button>
                </div>
              </div>
              <div className="mt-4">
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Description</label>
                <input
                  value={deliveryType.description}
                  onChange={(e) => handleDeliveryTypeUpdate(deliveryType.id, "description", e.target.value)}
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 dark:focus:ring-sky-400 focus:border-transparent"
                  placeholder="Enter delivery method description"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderOrdersTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Orders Management</h3>
        <button className="bg-green-500 hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors">
          + New Order
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Order ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Client
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Country
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Weight
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    {order.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    {order.client}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    {countries.find((c) => c.id === order.country)?.flag}{" "}
                    {countries.find((c) => c.id === order.country)?.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    {order.weight} kg
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    ${order.total}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-900 dark:hover:text-indigo-300 mr-3">
                      Edit
                    </button>
                    <button className="text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const renderAnalyticsTab = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics Dashboard</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
                <span className="text-white text-sm">📦</span>
              </div>
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">Total Orders</dt>
                <dd className="text-lg font-medium text-gray-900 dark:text-white">{analytics.totalOrders}</dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center">
                <span className="text-white text-sm">💰</span>
              </div>
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">Total Revenue</dt>
                <dd className="text-lg font-medium text-gray-900 dark:text-white">
                  ${analytics.totalRevenue.toLocaleString()}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-purple-500 rounded-md flex items-center justify-center">
                <span className="text-white text-sm">👥</span>
              </div>
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">Active Clients</dt>
                <dd className="text-lg font-medium text-gray-900 dark:text-white">{analytics.activeClients}</dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-orange-500 rounded-md flex items-center justify-center">
                <span className="text-white text-sm">⏱️</span>
              </div>
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">Avg Delivery Time</dt>
                <dd className="text-lg font-medium text-gray-900 dark:text-white">{analytics.avgDeliveryTime} days</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6">
        <h4 className="text-lg font-medium mb-4 text-gray-900 dark:text-white">Recent Activity</h4>
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0 w-2 h-2 bg-green-400 rounded-full"></div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-900 dark:text-white">New order from Turkey - ORD-004</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">2 minutes ago</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0 w-2 h-2 bg-blue-400 rounded-full"></div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-900 dark:text-white">Order ORD-002 delivered successfully</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">1 hour ago</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0 w-2 h-2 bg-yellow-400 rounded-full"></div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-900 dark:text-white">Price updated for China delivery</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">3 hours ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderClientsTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Client Management</h3>
        <button className="bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
          + Add Client
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6">
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search clients..."
            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 dark:focus:ring-sky-400 focus:border-transparent"
          />
        </div>

        <div className="space-y-4">
          {[
            { name: "Иван Петров", email: "ivan@example.com", phone: "+7 999 123 45 67", orders: 15, status: "Active" },
            {
              name: "Мария Сидорова",
              email: "maria@example.com",
              phone: "+7 999 234 56 78",
              orders: 8,
              status: "Active",
            },
            {
              name: "Алексей Козлов",
              email: "alexey@example.com",
              phone: "+7 999 345 67 89",
              orders: 23,
              status: "VIP",
            },
          ].map((client, index) => (
            <div
              key={index}
              className="border border-gray-200 dark:border-gray-600 rounded-lg p-4 bg-gray-50 dark:bg-gray-700/50"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">{client.name}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{client.email}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{client.phone}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{client.orders} orders</p>
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      client.status === "VIP"
                        ? "bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300"
                        : "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300"
                    }`}
                  >
                    {client.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderSettingsTab = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">System Settings</h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6">
          <h4 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">General Settings</h4>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Company Name</label>
              <input
                type="text"
                defaultValue="CargoExpress"
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 dark:focus:ring-sky-400 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Support Email</label>
              <input
                type="email"
                defaultValue="support@cargoexpress.com"
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 dark:focus:ring-sky-400 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                Default Currency
              </label>
              <select className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 dark:focus:ring-sky-400 focus:border-transparent">
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="RUB">RUB</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6">
          <h4 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Notification Settings</h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Email Notifications</span>
              <input
                type="checkbox"
                defaultChecked
                className="rounded text-sky-500 focus:ring-sky-500 dark:focus:ring-sky-400"
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">SMS Notifications</span>
              <input type="checkbox" className="rounded text-sky-500 focus:ring-sky-500 dark:focus:ring-sky-400" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Push Notifications</span>
              <input
                type="checkbox"
                defaultChecked
                className="rounded text-sky-500 focus:ring-sky-500 dark:focus:ring-sky-400"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderTabContent = () => {
    switch (activeTab) {
      case "pricing":
        return renderPricingTab()
      case "statistics":
        return renderStatisticsTab()
      case "orders":
        return renderOrdersTab()
      case "analytics":
        return renderAnalyticsTab()
      case "clients":
        return renderClientsTab()
      case "settings":
        return renderSettingsTab()
      default:
        return renderPricingTab()
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20 transition-colors duration-300">
      <div className="px-4 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Admin Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-300">Comprehensive management system for cargo operations</p>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="-mb-px flex space-x-8 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                    activeTab === tab.id
                      ? "border-blue-500 text-blue-600 dark:text-blue-400"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300"
                  }`}
                >
                  <span>{tab.icon}</span>
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {renderTabContent()}

        {/* Save Button */}
        <div className="flex justify-center py-8">
          <button className="bg-green-500 hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700 text-white px-8 py-3 rounded-lg flex items-center gap-2 text-lg shadow-lg transition-colors">
            <span>💾</span>
            Save All Changes
          </button>
        </div>
      </div>
    </div>
  )
}

export default AdminPanel
