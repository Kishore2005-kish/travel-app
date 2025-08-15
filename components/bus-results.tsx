"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BusIcon, ClockIcon, MapPinIcon } from "lucide-react"

interface BusResultsProps {
  searchData: {
    from: string
    to: string
    departure: string
    passengers: string
  }
  onBusSelect: (bus: any) => void
}

export function BusResults({ searchData, onBusSelect }: BusResultsProps) {
  // Mock bus data - in real app this would come from API
  const buses = [
    {
      id: 1,
      operator: "Luxury Express",
      busNumber: "LE 401",
      departure: { time: "08:00", terminal: "Port Authority", city: searchData.from || "New York" },
      arrival: { time: "12:30", terminal: "Union Station", city: searchData.to || "Washington DC" },
      duration: "4h 30m",
      price: 45,
      busType: "Luxury",
      amenities: ["Wi-Fi", "Power Outlets", "Restroom", "Reclining Seats"],
      seatsAvailable: 12,
      totalSeats: 45,
      rating: 4.8,
    },
    {
      id: 2,
      operator: "Budget Travel",
      busNumber: "BT 205",
      departure: { time: "10:15", terminal: "Port Authority", city: searchData.from || "New York" },
      arrival: { time: "15:00", terminal: "Union Station", city: searchData.to || "Washington DC" },
      duration: "4h 45m",
      price: 25,
      busType: "Standard",
      amenities: ["Wi-Fi", "Restroom"],
      seatsAvailable: 8,
      totalSeats: 55,
      rating: 4.2,
    },
    {
      id: 3,
      operator: "Overnight Express",
      busNumber: "OE 301",
      departure: { time: "23:30", terminal: "Port Authority", city: searchData.from || "New York" },
      arrival: { time: "06:15", terminal: "Union Station", city: searchData.to || "Washington DC" },
      duration: "6h 45m",
      price: 65,
      busType: "Sleeper",
      amenities: ["Wi-Fi", "Power Outlets", "Restroom", "Blankets", "Sleeper Seats"],
      seatsAvailable: 6,
      totalSeats: 32,
      rating: 4.6,
    },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Bus Results</h1>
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
        {buses.map((bus) => (
          <Card key={bus.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                    <BusIcon className="h-5 w-5 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{bus.operator}</h3>
                    <div className="flex items-center gap-2">
                      <p className="text-sm text-gray-600">{bus.busNumber}</p>
                      <Badge
                        variant={
                          bus.busType === "Luxury" ? "default" : bus.busType === "Sleeper" ? "secondary" : "outline"
                        }
                        className="text-xs"
                      >
                        {bus.busType}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-500">★</span>
                        <span className="text-sm text-gray-600">{bus.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-2xl font-bold text-gray-800">{bus.departure.time}</p>
                    <p className="text-sm text-gray-600">{bus.departure.terminal}</p>
                    <p className="text-sm text-gray-500">{bus.departure.city}</p>
                  </div>

                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-1">{bus.duration}</p>
                    <div className="flex items-center justify-center">
                      <div className="h-px bg-gray-300 flex-1"></div>
                      <BusIcon className="h-4 w-4 text-gray-400 mx-2" />
                      <div className="h-px bg-gray-300 flex-1"></div>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">Direct</p>
                  </div>

                  <div className="text-right md:text-left">
                    <p className="text-2xl font-bold text-gray-800">{bus.arrival.time}</p>
                    <p className="text-sm text-gray-600">{bus.arrival.terminal}</p>
                    <p className="text-sm text-gray-500">{bus.arrival.city}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {bus.amenities.slice(0, 4).map((amenity) => (
                    <Badge key={amenity} variant="secondary" className="text-xs">
                      {amenity}
                    </Badge>
                  ))}
                  {bus.amenities.length > 4 && (
                    <Badge variant="secondary" className="text-xs">
                      +{bus.amenities.length - 4} more
                    </Badge>
                  )}
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>
                    {bus.seatsAvailable} of {bus.totalSeats} seats available
                  </span>
                  <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                  <span>Free cancellation</span>
                </div>
              </div>

              <div className="text-right ml-6">
                <div className="mb-4">
                  <p className="text-3xl font-bold text-orange-600">${bus.price}</p>
                  <p className="text-sm text-gray-600">per person</p>
                </div>
                <Button
                  onClick={() => onBusSelect(bus)}
                  className="bg-orange-600 hover:bg-orange-700 text-white px-8"
                  disabled={bus.seatsAvailable === 0}
                >
                  {bus.seatsAvailable === 0 ? "Sold Out" : "Select Bus"}
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
