"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button" // Fixed Button import to use shadcn/ui Button

export function SearchInterface() {
  const router = useRouter()
  const [searchData, setSearchData] = useState({
    from: "",
    to: "",
    departure: "",
    passengers: "1",
  })

  const indianCities = [
    "Mumbai",
    "Delhi",
    "Bangalore",
    "Hyderabad",
    "Chennai",
    "Kolkata",
    "Pune",
    "Ahmedabad",
    "Jaipur",
    "Lucknow",
    "Kanpur",
    "Nagpur",
    "Indore",
    "Thane",
    "Bhopal",
    "Visakhapatnam",
    "Patna",
    "Vadodara",
    "Ghaziabad",
    "Ludhiana",
    "Agra",
    "Nashik",
    "Faridabad",
    "Meerut",
    "Rajkot",
    "Kalyan-Dombivali",
    "Vasai-Virar",
    "Varanasi",
    "Srinagar",
    "Aurangabad",
    "Dhanbad",
    "Amritsar",
    "Navi Mumbai",
    "Allahabad",
    "Ranchi",
    "Howrah",
    "Coimbatore",
    "Jabalpur",
    "Gwalior",
    "Vijayawada",
  ]

  const handleSearch = () => {
    if (!searchData.from || !searchData.to || !searchData.departure) {
      alert("Please fill in all required fields")
      return
    }

    const params = new URLSearchParams({
      from: searchData.from,
      to: searchData.to,
      departure: searchData.departure,
      passengers: searchData.passengers,
    })

    // Default to flights page for main search
    router.push(`/flights?${params.toString()}`)
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Find Your Perfect Journey</h2>
        <p className="text-gray-600">Search flights, trains, and buses across India</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <div className="lg:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">From</label>
          <select
            value={searchData.from}
            onChange={(e) => setSearchData({ ...searchData, from: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="">Select departure city</option>
            {indianCities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
          <select
            value={searchData.to}
            onChange={(e) => setSearchData({ ...searchData, to: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="">Select destination city</option>
            {indianCities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">Departure</label>
          <input
            type="date"
            value={searchData.departure}
            onChange={(e) => setSearchData({ ...searchData, departure: e.target.value })}
            min={new Date().toISOString().split("T")[0]}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>

        <div className="lg:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">Passengers</label>
          <select
            value={searchData.passengers}
            onChange={(e) => setSearchData({ ...searchData, passengers: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="1">1 Passenger</option>
            <option value="2">2 Passengers</option>
            <option value="3">3 Passengers</option>
            <option value="4">4 Passengers</option>
            <option value="5">5 Passengers</option>
            <option value="6">6 Passengers</option>
            <option value="7">7 Passengers</option>
            <option value="8">8 Passengers</option>
            <option value="9">9 Passengers</option>
          </select>
        </div>

        <div className="lg:col-span-1 flex items-end">
          <Button
            onClick={handleSearch}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors"
          >
            Search
          </Button>
        </div>
      </div>

      <div className="text-center text-sm text-gray-500">
        <p>Search across 40+ Indian cities • Best prices guaranteed • Instant booking confirmation</p>
      </div>
    </div>
  )
}
