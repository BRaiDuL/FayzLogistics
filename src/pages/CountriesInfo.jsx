"use client"

import { useAdmin } from "../contexts/AdminContext"
import { useTheme } from "../contexts/ThemeContext"
import { useState } from "react"

const CountriesInfo = () => {
  const { adminData } = useAdmin()
  const { isDark } = useTheme()
  const [selectedCountry, setSelectedCountry] = useState(null)

  const countries = [
    {
      id: "turkey",
      name: "Турция",
      flag: "🇹🇷",
      gradient: isDark ? "from-red-600 to-orange-600" : "from-red-500 to-orange-500",
      image: "https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "russia",
      name: "Россия",
      flag: "🇷🇺",
      gradient: isDark ? "from-blue-600 to-indigo-700" : "from-blue-500 to-indigo-600",
      image: "https://images.pexels.com/photos/2363/france-landmark-lights-night.jpg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "china",
      name: "Китай",
      flag: "🇨🇳",
      gradient: isDark ? "from-yellow-600 to-red-600" : "from-yellow-500 to-red-500",
      image: "https://images.pexels.com/photos/2412603/pexels-photo-2412603.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ]

  const deliveryMethodIcons = {
    airplane: "✈️",
    ship: "🚢",
    truck: "🚛",
    train: "🚂",
  }

  const getDeliveryMethods = (countryId) => {
    return (
      adminData[countryId]?.deliveryTypes?.map((type) => ({
        icon: deliveryMethodIcons[type.method],
        name: type.method,
        time: type.deliveryTime,
        multiplier: type.price,
      })) || []
    )
  }

  return (
    <div className={`pt-16 min-h-screen transition-colors duration-500 ${isDark ? "bg-gray-900" : "bg-gray-50"}`}>
      {/* Hero Section */}
      <section
        className={`relative py-20 overflow-hidden ${isDark
            ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
            : "bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900"
          }`}
      >
        <div className="absolute inset-0">
          <div
            className={`absolute top-20 left-20 w-32 h-32 rounded-full blur-xl animate-pulse ${isDark
                ? "bg-gradient-to-r from-cyan-400/10 to-blue-500/10"
                : "bg-gradient-to-r from-cyan-400/20 to-blue-500/20"
              }`}
          ></div>
          <div
            className={`absolute bottom-20 right-20 w-48 h-48 rounded-full blur-xl animate-pulse ${isDark
                ? "bg-gradient-to-r from-purple-400/10 to-pink-500/10"
                : "bg-gradient-to-r from-purple-400/20 to-pink-500/20"
              }`}
            style={{ animationDelay: "2s" }}
          ></div>
        </div>
        

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          
          <h1
            className={`text-5xl md:text-7xl font-black mb-6 animate-slide-up ${isDark
                ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500"
                : "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600"
              }`}
          >
            Информация по странам
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: "0.3s" }}>
            Подробная информация о доставке, ценах и условиях для каждой страны
          </p>
        </div>
      </section>

      {/* Countries Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {countries.map((country, index) => {
              const countryData = adminData[country.id]
              const deliveryMethods = getDeliveryMethods(country.id)

              return (
                <div
                  key={country.id}
                  className={`group rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-500 border ${isDark ? "bg-gray-800 border-gray-700/50" : "bg-white border-gray-200/50"
                    }`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Header with Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={country.image || "/placeholder.svg"}
                      alt={country.name}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${country.gradient} opacity-80`}></div>
                    <div className="absolute top-4 right-4 text-4xl animate-bounce-slow">{country.flag}</div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-3xl font-black drop-shadow-lg">{country.name}</h3>
                      <p className="text-lg opacity-90 drop-shadow-md">Карго доставка</p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-6">
                    {/* Pricing Info */}
                    <div
                      className={`rounded-2xl p-4 ${isDark
                          ? "bg-gradient-to-r from-blue-900/20 to-purple-900/20"
                          : "bg-gradient-to-r from-blue-50 to-purple-50"
                        }`}
                    >
                      <h4
                        className={`text-lg font-bold mb-3 flex items-center gap-2 ${isDark ? "text-white" : "text-gray-900"
                          }`}
                      >
                        💰 Ценовая информация
                      </h4>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className={isDark ? "text-gray-400" : "text-gray-600"}>Базовая цена:</span>
                          <p className={`font-bold ${isDark ? "text-blue-400" : "text-blue-600"}`}>
                            ${countryData?.basePricePerKg || 0}/кг
                          </p>
                        </div>
                        <div>
                          <span className={isDark ? "text-gray-400" : "text-gray-600"}>Валюта:</span>
                          <p className={`font-bold ${isDark ? "text-green-400" : "text-green-600"}`}>
                            {countryData?.currency || "USD"}
                          </p>
                        </div>
                        <div>
                          <span className={isDark ? "text-gray-400" : "text-gray-600"}>Таможня:</span>
                          <p className={`font-bold ${isDark ? "text-purple-400" : "text-purple-600"}`}>
                            ${countryData?.customsFee || 0}
                          </p>
                        </div>
                        <div>
                          <span className={isDark ? "text-gray-400" : "text-gray-600"}>Страховка:</span>
                          <p className={`font-bold ${isDark ? "text-orange-400" : "text-orange-600"}`}>
                            {countryData?.insuranceFee || 0}%
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Weight Limits */}
                    <div
                      className={`rounded-2xl p-4 ${isDark
                          ? "bg-gradient-to-r from-green-900/20 to-emerald-900/20"
                          : "bg-gradient-to-r from-green-50 to-emerald-50"
                        }`}
                    >
                      <h4
                        className={`text-lg font-bold mb-3 flex items-center gap-2 ${isDark ? "text-white" : "text-gray-900"
                          }`}
                      >
                        ⚖️ Ограничения по весу
                      </h4>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className={isDark ? "text-gray-400" : "text-gray-600"}>Мин. вес:</span>
                          <p className={`font-bold ${isDark ? "text-green-400" : "text-green-600"}`}>
                            {countryData?.minWeight || 0} кг
                          </p>
                        </div>
                        <div>
                          <span className={isDark ? "text-gray-400" : "text-gray-600"}>Макс. вес:</span>
                          <p className={`font-bold ${isDark ? "text-red-400" : "text-red-600"}`}>
                            {countryData?.maxWeight || 1000} кг
                          </p>
                        </div>
                        <div>
                          <span className={isDark ? "text-gray-400" : "text-gray-600"}>Обработка:</span>
                          <p className={`font-bold ${isDark ? "text-blue-400" : "text-blue-600"}`}>
                            ${countryData?.handlingFee || 0}
                          </p>
                        </div>
                        <div>
                          <span className={isDark ? "text-gray-400" : "text-gray-600"}>Заказов:</span>
                          <p className={`font-bold ${isDark ? "text-purple-400" : "text-purple-600"}`}>
                            {countryData?.totalOrders || 0}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Delivery Methods */}
                    <div
                      className={`rounded-2xl p-4 ${isDark
                          ? "bg-gradient-to-r from-orange-900/20 to-red-900/20"
                          : "bg-gradient-to-r from-orange-50 to-red-50"
                        }`}
                    >
                      <h4
                        className={`text-lg font-bold mb-3 flex items-center gap-2 ${isDark ? "text-white" : "text-gray-900"
                          }`}
                      >
                        🚚 Способы доставки
                      </h4>
                      <div className="space-y-2">
                        {deliveryMethods.length > 0 ? (
                          deliveryMethods.map((method, idx) => (
                            <div
                              key={idx}
                              className={`flex items-center justify-between rounded-lg p-2 ${isDark ? "bg-gray-700/50" : "bg-white/50"
                                }`}
                            >
                              <div className="flex items-center gap-2">
                                <span className="text-lg">{method.icon}</span>
                                <span className="font-medium capitalize">{method.name}</span>
                              </div>
                              <div className="text-right">
                                <p className={`text-sm font-bold ${isDark ? "text-blue-400" : "text-blue-600"}`}>
                                  {method.time}
                                </p>
                                <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                                  {method.multiplier}x
                                </p>
                              </div>
                            </div>
                          ))
                        ) : (
                          <p className={`text-center ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                            Способы доставки не настроены
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Statistics */}
                    <div
                      className={`rounded-2xl p-4 ${isDark
                          ? "bg-gradient-to-r from-purple-900/20 to-pink-900/20"
                          : "bg-gradient-to-r from-purple-50 to-pink-50"
                        }`}
                    >
                      <h4
                        className={`text-lg font-bold mb-3 flex items-center gap-2 ${isDark ? "text-white" : "text-gray-900"
                          }`}
                      >
                        📊 Статистика
                      </h4>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className={isDark ? "text-gray-400" : "text-gray-600"}>Активных:</span>
                          <p className={`font-bold ${isDark ? "text-green-400" : "text-green-600"}`}>
                            {countryData?.activeOrders || 0}
                          </p>
                        </div>
                        <div>
                          <span className={isDark ? "text-gray-400" : "text-gray-600"}>Доставлено:</span>
                          <p className={`font-bold ${isDark ? "text-blue-400" : "text-blue-600"}`}>
                            {countryData?.completedOrders || 0}
                          </p>
                        </div>
                        <div>
                          <span className={isDark ? "text-gray-400" : "text-gray-600"}>Среднее время:</span>
                          <p className={`font-bold ${isDark ? "text-orange-400" : "text-orange-600"}`}>
                            {countryData?.avgDeliveryTime || 0} дн.
                          </p>
                        </div>
                        <div>
                          <span className={isDark ? "text-gray-400" : "text-gray-600"}>Рейтинг:</span>
                          <p className={`font-bold ${isDark ? "text-yellow-400" : "text-yellow-600"}`}>
                            {countryData?.rating || 5.0}⭐
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Action Button */}
                    <button
                      onClick={() => setSelectedCountry(country)}
                      className={`w-full font-bold py-3 rounded-2xl transform hover:scale-105 transition-all duration-300 shadow-lg bg-gradient-to-r ${country.gradient} text-white`}
                    >
                      Подробнее о доставке
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Modal for detailed info */}
      {selectedCountry && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div
            className={`rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto ${isDark ? "bg-gray-800" : "bg-white"
              }`}
          >
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className={`text-2xl font-bold flex items-center gap-3 ${isDark ? "text-white" : "text-gray-900"}`}>
                  <span className="text-3xl">{selectedCountry.flag}</span>
                  Детальная информация - {selectedCountry.name}
                </h3>
                <button
                  onClick={() => setSelectedCountry(null)}
                  className={`text-2xl transition-colors duration-300 ${isDark ? "text-gray-400 hover:text-gray-200" : "text-gray-500 hover:text-gray-700"
                    }`}
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div className={`rounded-lg p-4 ${isDark ? "bg-gray-700" : "bg-gray-50"}`}>
                  <h4 className="font-bold mb-2">Полная информация о ценах:</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Базовая цена за кг: ${adminData[selectedCountry.id]?.basePricePerKg || 0}</li>
                    <li>• Таможенный сбор: ${adminData[selectedCountry.id]?.customsFee || 0}</li>
                    <li>• Страхование: {adminData[selectedCountry.id]?.insuranceFee || 0}% от стоимости</li>
                    <li>• Обработка: ${adminData[selectedCountry.id]?.handlingFee || 0}</li>
                  </ul>
                </div>

                <div className={`rounded-lg p-4 ${isDark ? "bg-gray-700" : "bg-gray-50"}`}>
                  <h4 className="font-bold mb-2">Условия доставки:</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Минимальный вес: {adminData[selectedCountry.id]?.minWeight || 0} кг</li>
                    <li>• Максимальный вес: {adminData[selectedCountry.id]?.maxWeight || 1000} кг</li>
                    <li>• Валюта расчетов: {adminData[selectedCountry.id]?.currency || "USD"}</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CountriesInfo
