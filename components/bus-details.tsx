"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BusIcon, ArrowLeftIcon, WifiIcon, ZapIcon, StarIcon } from "lucide-react"

interface BusDetailsProps {
  bus: any
  onBook: () => void
  onBack: () => void
}

export function BusDetails({ bus, onBook, onBack }: BusDetailsProps) {
  return (
    <div>
      <div className="mb-6">
        <Button variant="ghost" onClick={onBack} className="mb-4 text-orange-600 hover:text-orange-700">
          <ArrowLeftIcon className="h-4 w-4 mr-2" />
          Back to Results
        </Button>
        <h1 className="text-3xl font-bold text-gray-800">Bus Details</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Bus Overview */}
          <Card className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <BusIcon className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-800">{bus.operator}</h2>
                <div className="flex items-center gap-2">
                  <p className="text-gray-600">{bus.busNumber}</p>
                  <Badge
                    variant={bus.busType === "Luxury" ? "default" : bus.busType === "Sleeper" ? "secondary" : "outline"}
                  >
                    {bus.busType}
                  </Badge>
                  <div className="flex items-center gap-1">
                    <StarIcon className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm text-gray-600">{bus.rating}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Departure</p>
                <p className="text-2xl font-bold text-gray-800">{bus.departure.time}</p>
                <p className="text-gray-600">{bus.departure.terminal}</p>
                <p className="text-sm text-gray-500">{bus.departure.city}</p>
              </div>

              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">Journey Time</p>
                <p className="text-lg font-semibold text-gray-800">{bus.duration}</p>
                <div className="flex items-center justify-center my-2">
                  <div className="h-px bg-gray-300 flex-1"></div>
                  <BusIcon className="h-4 w-4 text-gray-400 mx-2" />
                  <div className="h-px bg-gray-300 flex-1"></div>
                </div>
                <Badge variant="secondary">Direct Route</Badge>
              </div>

              <div className="text-right md:text-left">
                <p className="text-sm text-gray-600 mb-1">Arrival</p>
                <p className="text-2xl font-bold text-gray-800">{bus.arrival.time}</p>
                <p className="text-gray-600">{bus.arrival.terminal}</p>
                <p className="text-sm text-gray-500">{bus.arrival.city}</p>
              </div>
            </div>
          </Card>

          {/* Seat Selection Preview */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Seat Availability</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-600">Available Seats</span>
                <span className="font-semibold text-orange-600">
                  {bus.seatsAvailable} of {bus.totalSeats}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-orange-600 h-2 rounded-full"
                  style={{ width: `${((bus.totalSeats - bus.seatsAvailable) / bus.totalSeats) * 100}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-2">Seat selection available during booking</p>
            </div>
          </Card>

          {/* Amenities */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Onboard Amenities</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bus.amenities.includes("Wi-Fi") && (
                <div className="flex items-center gap-3">
                  <WifiIcon className="h-5 w-5 text-orange-600" />
                  <span className="text-gray-700">Free Wi-Fi</span>
                </div>
              )}
              {bus.amenities.includes("Power Outlets") && (
                <div className="flex items-center gap-3">
                  <ZapIcon className="h-5 w-5 text-orange-600" />
                  <span className="text-gray-700">Power Outlets</span>
                </div>
              )}
              {bus.amenities.includes("Restroom") && (
                <div className="flex items-center gap-3">
                  <span className="text-gray-700">🚻 Onboard Restroom</span>
                </div>
              )}
              {bus.amenities.includes("Reclining Seats") && (
                <div className="flex items-center gap-3">
                  <span className="text-gray-700">🪑 Reclining Seats</span>
                </div>
              )}
              {bus.amenities.includes("Sleeper Seats") && (
                <div className="flex items-center gap-3">
                  <span className="text-gray-700">🛏️ Sleeper Seats</span>
                </div>
              )}
              {bus.amenities.includes("Blankets") && (
                <div className="flex items-center gap-3">
                  <span className="text-gray-700">🧥 Complimentary Blankets</span>
                </div>
              )}
            </div>
          </Card>

          {/* Policies */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Booking Policies</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-700">Carry-on bag</span>
                <span className="text-green-600 font-semibold">Included</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Checked luggage (up to 50 lbs)</span>
                <span className="text-gray-600">$15</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Cancellation</span>
                <span className="text-green-600 font-semibold">Free up to 24h before</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Rescheduling</span>
                <span className="text-gray-600">$10 fee</span>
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
                <p className="font-semibold text-gray-800">{bus.busType} Bus</p>
                <p className="text-sm text-gray-600">{bus.operator}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">
                  {bus.departure.city} → {bus.arrival.city}
                </p>
                <p className="text-sm text-gray-600">
                  {bus.departure.time} - {bus.arrival.time}
                </p>
              </div>
              <hr />
              <div className="flex justify-between">
                <span className="text-gray-600">Base fare</span>
                <span className="text-gray-800">${bus.price}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Booking fee</span>
                <span className="text-gray-800">$3</span>
              </div>
              <hr />
              <div className="flex justify-between font-semibold text-lg">
                <span className="text-gray-800">Total</span>
                <span className="text-orange-600">${bus.price + 3}</span>
              </div>
            </div>

            <Button
              onClick={onBook}
              disabled={bus.seatsAvailable === 0}
              className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 text-lg font-semibold disabled:opacity-50"
            >
              {bus.seatsAvailable === 0 ? "Sold Out" : "Continue to Passenger Details"}
            </Button>

            <p className="text-xs text-gray-500 mt-3 text-center">Free cancellation up to 24 hours before departure</p>
          </Card>
        </div>
      </div>
    </div>
  )
}
