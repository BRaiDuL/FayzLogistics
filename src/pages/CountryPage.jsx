"use client"

import { useParams } from "react-router-dom"
import { useAdmin } from "../contexts/AdminContext"

const CountryPage = () => {
  const { country } = useParams()
  const { adminData } = useAdmin()

  const countryInfo = {
    turkey: { name: "Turkey", flag: "🇹🇷", color: "from-red-500 to-orange-500" },
    russia: { name: "Russia", flag: "🇷🇺", color: "from-blue-500 to-indigo-600" },
    china: { name: "China", flag: "🇨🇳", color: "from-yellow-500 to-red-500" },
  }

  const deliveryMethodIcons = {
    airplane: "✈️",
    ship: "🚢",
    truck: "🚛",
    train: "🚂",
  }

  const currentCountry = countryInfo[country]
  const countryData = adminData[country]

  if (!currentCountry) {
    return <div className="pt-20 text-center">Country not found</div>
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-16">
      {/* Hero Section */}
      <section className={`py-24 bg-gradient-to-br ${currentCountry.color} relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="text-8xl mb-6 animate-bounce-slow">{currentCountry.flag}</div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6">Cargo from {currentCountry.name}</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Professional cargo delivery services with competitive rates and reliable timing
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Pricing Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-center">
            <div className="text-blue-500 text-4xl mb-4">🧮</div>
            <h3 className="text-xl font-bold mb-2">Base Price</h3>
            <div className="text-3xl font-bold text-blue-600">${countryData?.basePricePerKg || 0}</div>
            <p className="text-gray-600 dark:text-gray-400">per kg</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-center">
            <div className="text-green-500 text-4xl mb-4">🛡️</div>
            <h3 className="text-xl font-bold mb-2">Insurance</h3>
            <div className="text-3xl font-bold text-green-600">{countryData?.insuranceFee || 0}%</div>
            <p className="text-gray-600 dark:text-gray-400">of cargo value</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-center">
            <div className="text-purple-500 text-4xl mb-4">🚛</div>
            <h3 className="text-xl font-bold mb-2">Customs Fee</h3>
            <div className="text-3xl font-bold text-purple-600">${countryData?.customsFee || 0}</div>
            <p className="text-gray-600 dark:text-gray-400">fixed fee</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-center">
            <div className="text-orange-500 text-4xl mb-4">⏰</div>
            <h3 className="text-xl font-bold mb-2">Min Weight</h3>
            <div className="text-3xl font-bold text-orange-600">{countryData?.minWeight || 0} kg</div>
            <p className="text-gray-600 dark:text-gray-400">minimum order</p>
          </div>
        </div>

        {/* Delivery Methods */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-12">
          <h2 className="text-2xl font-bold mb-6">Available Delivery Methods</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {countryData?.deliveryTypes?.map((deliveryType) => (
              <div
                key={deliveryType.id}
                className="border border-gray-200 dark:border-gray-600 rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-4xl">{deliveryMethodIcons[deliveryType.method]}</div>
                  <div>
                    <h3 className="text-xl font-bold capitalize">{deliveryType.method}</h3>
                    <span className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2 py-1 rounded text-sm">
                      {deliveryType.deliveryTime}
                    </span>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{deliveryType.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Price Multiplier:</span>
                  <span className="text-lg font-bold text-blue-600">{deliveryType.price}x</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Price Calculator */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold mb-6">Price Calculator</h2>
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-4">Calculate Your Shipping Cost</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium mb-2">Weight (kg)</label>
                <input
                  type="number"
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Enter weight"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Delivery Method</label>
                <select className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                  <option>Select method</option>
                  {countryData?.deliveryTypes?.map((type) => (
                    <option key={type.id} value={type.id}>
                      {deliveryMethodIcons[type.method]} {type.method} - {type.deliveryTime}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Cargo Value ($)</label>
                <input
                  type="number"
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Enter value"
                />
              </div>
            </div>
            <button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-3 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300">
              Calculate Total Cost
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CountryPage