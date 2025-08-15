"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrainIcon, ArrowLeftIcon, WifiIcon, UtensilsIcon, ZapIcon } from "lucide-react"

interface TrainDetailsProps {
  train: any
  onBook: () => void
  onBack: () => void
}

export function TrainDetails({ train, onBook, onBack }: TrainDetailsProps) {
  const [selectedClass, setSelectedClass] = useState(train.classes.find((c: any) => c.available) || train.classes[0])

  return (
    <div>
      <div className="mb-6">
        <Button variant="ghost" onClick={onBack} className="mb-4 text-green-600 hover:text-green-700">
          <ArrowLeftIcon className="h-4 w-4 mr-2" />
          Back to Results
        </Button>
        <h1 className="text-3xl font-bold text-gray-800">Train Details</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Train Overview */}
          <Card className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <TrainIcon className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-800">{train.operator}</h2>
                <p className="text-gray-600">
                  {train.trainNumber} • {train.stops} stops
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Departure</p>
                <p className="text-2xl font-bold text-gray-800">{train.departure.time}</p>
                <p className="text-gray-600">{train.departure.station}</p>
                <p className="text-sm text-gray-500">{train.departure.city}</p>
              </div>

              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">Journey Time</p>
                <p className="text-lg font-semibold text-gray-800">{train.duration}</p>
                <div className="flex items-center justify-center my-2">
                  <div className="h-px bg-gray-300 flex-1"></div>
                  <TrainIcon className="h-4 w-4 text-gray-400 mx-2" />
                  <div className="h-px bg-gray-300 flex-1"></div>
                </div>
                <Badge variant="secondary">{train.stops} stops</Badge>
              </div>

              <div className="text-right md:text-left">
                <p className="text-sm text-gray-600 mb-1">Arrival</p>
                <p className="text-2xl font-bold text-gray-800">{train.arrival.time}</p>
                <p className="text-gray-600">{train.arrival.station}</p>
                <p className="text-sm text-gray-500">{train.arrival.city}</p>
              </div>
            </div>
          </Card>

          {/* Class Selection */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Select Class</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {train.classes.map((trainClass: any) => (
                <div
                  key={trainClass.name}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    selectedClass.name === trainClass.name
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 hover:border-green-300"
                  } ${!trainClass.available ? "opacity-50 cursor-not-allowed" : ""}`}
                  onClick={() => trainClass.available && setSelectedClass(trainClass)}
                >
                  <div className="text-center">
                    <h4 className="font-semibold text-gray-800 mb-2">{trainClass.name}</h4>
                    <p className="text-2xl font-bold text-green-600 mb-2">${trainClass.price}</p>
                    {!trainClass.available && (
                      <Badge variant="destructive" className="text-xs">
                        Sold Out
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Amenities */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Onboard Amenities</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {train.amenities.includes("Wi-Fi") && (
                <div className="flex items-center gap-3">
                  <WifiIcon className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700">Free Wi-Fi</span>
                </div>
              )}
              {train.amenities.includes("Power Outlets") && (
                <div className="flex items-center gap-3">
                  <ZapIcon className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700">Power Outlets</span>
                </div>
              )}
              {(train.amenities.includes("Cafe Car") || train.amenities.includes("Dining Car")) && (
                <div className="flex items-center gap-3">
                  <UtensilsIcon className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700">Food Service</span>
                </div>
              )}
              {train.amenities.includes("Quiet Car") && (
                <div className="flex items-center gap-3">
                  <span className="text-gray-700">🤫 Quiet Car Available</span>
                </div>
              )}
            </div>
          </Card>

          {/* Route Information */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Route Information</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                <div>
                  <p className="font-semibold text-gray-800">{train.departure.station}</p>
                  <p className="text-sm text-gray-600">
                    {train.departure.time} - {train.departure.city}
                  </p>
                </div>
              </div>
              {train.stops > 0 && (
                <div className="flex items-center gap-3 ml-1">
                  <div className="w-1 h-8 bg-gray-300"></div>
                  <p className="text-sm text-gray-600">{train.stops} intermediate stops</p>
                </div>
              )}
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                <div>
                  <p className="font-semibold text-gray-800">{train.arrival.station}</p>
                  <p className="text-sm text-gray-600">
                    {train.arrival.time} - {train.arrival.city}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Booking Summary */}
        <div>
          <Card className="p-6 sticky top-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Booking Summary</h3>

            <div className="space-y-3 mb-6">
              <div>
                <p className="font-semibold text-gray-800">{selectedClass.name} Class</p>
                <p className="text-sm text-gray-600">{train.operator}</p>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Base fare</span>
                <span className="text-gray-800">${selectedClass.price}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Booking fee</span>
                <span className="text-gray-800">$5</span>
              </div>
              <hr />
              <div className="flex justify-between font-semibold text-lg">
                <span className="text-gray-800">Total</span>
                <span className="text-green-600">${selectedClass.price + 5}</span>
              </div>
            </div>

            <Button
              onClick={onBook}
              disabled={!selectedClass.available}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 text-lg font-semibold disabled:opacity-50"
            >
              Continue to Passenger Details
            </Button>

            <p className="text-xs text-gray-500 mt-3 text-center">Free cancellation up to 2 hours before departure</p>
          </Card>
        </div>
      </div>
    </div>
  )
}
