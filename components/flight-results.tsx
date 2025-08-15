"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PlaneIcon, ClockIcon, MapPinIcon } from "lucide-react"

interface FlightResultsProps {
  searchData: {
    from: string
    to: string
    departure: string
    passengers: string
  }
  onFlightSelect: (flight: any) => void
}

export function FlightResults({ searchData, onFlightSelect }: FlightResultsProps) {
  // Mock flight data - in real app this would come from API
  const flights = [
    {
      id: 1,
      airline: "SkyWings Airlines",
      flightNumber: "SW 1234",
      departure: { time: "08:30", airport: "JFK", city: searchData.from || "New York" },
      arrival: { time: "11:45", airport: "LAX", city: searchData.to || "Los Angeles" },
      duration: "5h 15m",
      price: 299,
      stops: "Direct",
      aircraft: "Boeing 737",
    },
    {
      id: 2,
      airline: "AeroConnect",
      flightNumber: "AC 5678",
      departure: { time: "14:20", airport: "JFK", city: searchData.from || "New York" },
      arrival: { time: "17:55", airport: "LAX", city: searchData.to || "Los Angeles" },
      duration: "5h 35m",
      price: 249,
      stops: "Direct",
      aircraft: "Airbus A320",
    },
    {
      id: 3,
      airline: "Budget Air",
      flightNumber: "BA 9012",
      departure: { time: "06:15", airport: "JFK", city: searchData.from || "New York" },
      arrival: { time: "12:30", airport: "LAX", city: searchData.to || "Los Angeles" },
      duration: "8h 15m",
      price: 179,
      stops: "1 Stop in Chicago",
      aircraft: "Boeing 737",
    },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Flight Results</h1>
        <div className="flex items-center gap-4 text-gray-600">
          <div className="flex items-center gap-2">
            <MapPinIcon className="h-4 w-4" />
            <span>
              {searchData.from || "Departure"} → {searchData.to || "Destination"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <ClockIcon className="h-4 w-4" />
            <span>{searchData.departure || "Select date"}</span>
          </div>
          <span>
            {searchData.passengers} passenger{Number.parseInt(searchData.passengers) > 1 ? "s" : ""}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {flights.map((flight) => (
          <Card key={flight.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <PlaneIcon className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{flight.airline}</h3>
                    <p className="text-sm text-gray-600">
                      {flight.flightNumber} • {flight.aircraft}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-2xl font-bold text-gray-800">{flight.departure.time}</p>
                    <p className="text-sm text-gray-600">{flight.departure.airport}</p>
                    <p className="text-sm text-gray-500">{flight.departure.city}</p>
                  </div>

                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-1">{flight.duration}</p>
                    <div className="flex items-center justify-center">
                      <div className="h-px bg-gray-300 flex-1"></div>
                      <PlaneIcon className="h-4 w-4 text-gray-400 mx-2" />
                      <div className="h-px bg-gray-300 flex-1"></div>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{flight.stops}</p>
                  </div>

                  <div className="text-right md:text-left">
                    <p className="text-2xl font-bold text-gray-800">{flight.arrival.time}</p>
                    <p className="text-sm text-gray-600">{flight.arrival.airport}</p>
                    <p className="text-sm text-gray-500">{flight.arrival.city}</p>
                  </div>
                </div>
              </div>

              <div className="text-right ml-6">
                <div className="mb-4">
                  <p className="text-3xl font-bold text-blue-600">${flight.price}</p>
                  <p className="text-sm text-gray-600">per person</p>
                </div>
                <Button
                  onClick={() => onFlightSelect(flight)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8"
                >
                  Select Flight
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
