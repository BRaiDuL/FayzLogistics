"use client"

import { createContext, useContext, useState, useEffect } from "react"

const AdminContext = createContext(null)

const defaultCountryData = {
  basePricePerKg: 5.0,
  minWeight: 1,
  maxWeight: 1000,
  currency: "USD",
  customsFee: 25.0,
  insuranceFee: 2.0,
  handlingFee: 10.0,
  totalOrders: 0,
  activeOrders: 0,
  completedOrders: 0,
  avgDeliveryTime: 7,
  rating: 5.0,
  deliveryTypes: [
    {
      id: "1",
      method: "airplane",
      price: 2.0,
      deliveryTime: "3-5 days",
      description: "Fast air delivery for urgent shipments",
    },
    {
      id: "2",
      method: "ship",
      price: 1.0,
      deliveryTime: "15-20 days",
      description: "Economical sea freight for large shipments",
    },
  ],
}

export const AdminProvider = ({ children }) => {
  const [adminData, setAdminData] = useState({
    turkey: {
      ...defaultCountryData,
      totalOrders: 156,
      activeOrders: 23,
      completedOrders: 133,
      avgDeliveryTime: 8,
      rating: 4.8,
    },
    russia: {
      ...defaultCountryData,
      basePricePerKg: 4.5,
      totalOrders: 89,
      activeOrders: 12,
      completedOrders: 77,
      avgDeliveryTime: 6,
      rating: 4.9,
    },
    china: {
      ...defaultCountryData,
      basePricePerKg: 3.8,
      maxWeight: 2000,
      totalOrders: 234,
      activeOrders: 45,
      completedOrders: 189,
      avgDeliveryTime: 12,
      rating: 4.7,
    },
  })

  useEffect(() => {
    const savedData = localStorage.getItem("cargoAdminData")
    if (savedData) {
      setAdminData(JSON.parse(savedData))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("cargoAdminData", JSON.stringify(adminData))
  }, [adminData])

  const updateCountryData = (country, field, value) => {
    setAdminData((prev) => ({
      ...prev,
      [country]: {
        ...prev[country],
        [field]: value,
      },
    }))
  }

  const addDeliveryType = (country, deliveryType) => {
    setAdminData((prev) => ({
      ...prev,
      [country]: {
        ...prev[country],
        deliveryTypes: [...prev[country].deliveryTypes, deliveryType],
      },
    }))
  }

  const removeDeliveryType = (country, typeId) => {
    setAdminData((prev) => ({
      ...prev,
      [country]: {
        ...prev[country],
        deliveryTypes: prev[country].deliveryTypes.filter((type) => type.id !== typeId),
      },
    }))
  }

  return (
    <AdminContext.Provider
      value={{
        adminData,
        updateCountryData,
        addDeliveryType,
        removeDeliveryType,
      }}
    >
      {children}
    </AdminContext.Provider>
  )
}

export const useAdmin = () => {
  const context = useContext(AdminContext)
  if (!context) {
    throw new Error("useAdmin must be used within AdminProvider")
  }
  return context
}