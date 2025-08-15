"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrainIcon, ClockIcon, MapPinIcon } from "lucide-react"

interface TrainResultsProps {
  searchData: {
    from: string
    to: string
    departure: string
    passengers: string
  }
  onTrainSelect: (train: any) => void
}

export function TrainResults({ searchData, onTrainSelect }: TrainResultsProps) {
  // Mock train data - in real app this would come from API
  const trains = [
    {
      id: 1,
      operator: "Express Rail",
      trainNumber: "ER 2001",
      departure: { time: "07:30", station: "Penn Station", city: searchData.from || "New York" },
      arrival: { time: "11:15", station: "Union Station", city: searchData.to || "Washington DC" },
      duration: "3h 45m",
      classes: [
        { name: "Economy", price: 89, available: true },
        { name: "Business", price: 149, available: true },
        { name: "First Class", price: 229, available: false },
      ],
      amenities: ["Wi-Fi", "Power Outlets", "Cafe Car"],
      stops: 2,
    },
    {
      id: 2,
      operator: "Regional Transit",
      trainNumber: "RT 1205",
      departure: { time: "09:45", station: "Penn Station", city: searchData.from || "New York" },
      arrival: { time: "14:20", station: "Union Station", city: searchData.to || "Washington DC" },
      duration: "4h 35m",
      classes: [
        { name: "Economy", price: 65, available: true },
        { name: "Business", price: 115, available: true },
      ],
      amenities: ["Wi-Fi", "Snack Service"],
      stops: 5,
    },
    {
      id: 3,
      operator: "High Speed Rail",
      trainNumber: "HSR 501",
      departure: { time: "14:00", station: "Penn Station", city: searchData.from || "New York" },
      arrival: { time: "17:10", station: "Union Station", city: searchData.to || "Washington DC" },
      duration: "3h 10m",
      classes: [
        { name: "Economy", price: 125, available: true },
        { name: "Business", price: 195, available: true },
        { name: "First Class", price: 285, available: true },
      ],
      amenities: ["Wi-Fi", "Power Outlets", "Dining Car", "Quiet Car"],
      stops: 1,
    },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Train Results</h1>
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
        {trains.map((train) => (
          <Card key={train.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <TrainIcon className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{train.operator}</h3>
                    <p className="text-sm text-gray-600">
                      {train.trainNumber} • {train.stops} stops
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-2xl font-bold text-gray-800">{train.departure.time}</p>
                    <p className="text-sm text-gray-600">{train.departure.station}</p>
                    <p className="text-sm text-gray-500">{train.departure.city}</p>
                  </div>

                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-1">{train.duration}</p>
                    <div className="flex items-center justify-center">
                      <div className="h-px bg-gray-300 flex-1"></div>
                      <TrainIcon className="h-4 w-4 text-gray-400 mx-2" />
                      <div className="h-px bg-gray-300 flex-1"></div>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{train.stops} stops</p>
                  </div>

                  <div className="text-right md:text-left">
                    <p className="text-2xl font-bold text-gray-800">{train.arrival.time}</p>
                    <p className="text-sm text-gray-600">{train.arrival.station}</p>
                    <p className="text-sm text-gray-500">{train.arrival.city}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {train.amenities.map((amenity) => (
                    <Badge key={amenity} variant="secondary" className="text-xs">
                      {amenity}
                    </Badge>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  {train.classes.map((trainClass) => (
                    <div key={trainClass.name} className="flex items-center gap-2">
                      <span className="text-sm text-gray-600">{trainClass.name}:</span>
                      <span className="font-semibold text-green-600">${trainClass.price}</span>
                      {!trainClass.available && (
                        <Badge variant="destructive" className="text-xs">
                          Sold Out
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-right ml-6">
                <div className="mb-4">
                  <p className="text-sm text-gray-600">Starting from</p>
                  <p className="text-3xl font-bold text-green-600">
                    ${Math.min(...train.classes.filter((c) => c.available).map((c) => c.price))}
                  </p>
                  <p className="text-sm text-gray-600">per person</p>
                </div>
                <Button
                  onClick={() => onTrainSelect(train)}
                  className="bg-green-600 hover:bg-green-700 text-white px-8"
                >
                  Select Train
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
