"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PlaneIcon, ArrowLeftIcon, WifiIcon, UtensilsIcon, BaggageClaimIcon } from "lucide-react"

interface FlightDetailsProps {
  flight: any
  onBook: () => void
  onBack: () => void
}

export function FlightDetails({ flight, onBook, onBack }: FlightDetailsProps) {
  return (
    <div>
      <div className="mb-6">
        <Button variant="ghost" onClick={onBack} className="mb-4 text-blue-600 hover:text-blue-700">
          <ArrowLeftIcon className="h-4 w-4 mr-2" />
          Back to Results
        </Button>
        <h1 className="text-3xl font-bold text-gray-800">Flight Details</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Flight Overview */}
          <Card className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <PlaneIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-800">{flight.airline}</h2>
                <p className="text-gray-600">
                  {flight.flightNumber} • {flight.aircraft}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Departure</p>
                <p className="text-2xl font-bold text-gray-800">{flight.departure.time}</p>
                <p className="text-gray-600">{flight.departure.airport}</p>
                <p className="text-sm text-gray-500">{flight.departure.city}</p>
              </div>

              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">Flight Time</p>
                <p className="text-lg font-semibold text-gray-800">{flight.duration}</p>
                <div className="flex items-center justify-center my-2">
                  <div className="h-px bg-gray-300 flex-1"></div>
                  <PlaneIcon className="h-4 w-4 text-gray-400 mx-2" />
                  <div className="h-px bg-gray-300 flex-1"></div>
                </div>
                <Badge variant="secondary">{flight.stops}</Badge>
              </div>

              <div className="text-right md:text-left">
                <p className="text-sm text-gray-600 mb-1">Arrival</p>
                <p className="text-2xl font-bold text-gray-800">{flight.arrival.time}</p>
                <p className="text-gray-600">{flight.arrival.airport}</p>
                <p className="text-sm text-gray-500">{flight.arrival.city}</p>
              </div>
            </div>
          </Card>

          {/* Amenities */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Included Amenities</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <WifiIcon className="h-5 w-5 text-blue-600" />
                <span className="text-gray-700">Free Wi-Fi</span>
              </div>
              <div className="flex items-center gap-3">
                <UtensilsIcon className="h-5 w-5 text-blue-600" />
                <span className="text-gray-700">Complimentary Snacks</span>
              </div>
              <div className="flex items-center gap-3">
                <BaggageClaimIcon className="h-5 w-5 text-blue-600" />
                <span className="text-gray-700">1 Carry-on Bag</span>
              </div>
            </div>
          </Card>

          {/* Baggage Policy */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Baggage Policy</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-700">Carry-on bag (up to 22 lbs)</span>
                <span className="text-green-600 font-semibold">Included</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Checked bag (up to 50 lbs)</span>
                <span className="text-gray-600">$35</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Additional checked bag</span>
                <span className="text-gray-600">$75</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Booking Summary */}
        <div>
          <Card className="p-6 sticky top-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Booking Summary</h3>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Base fare</span>
                <span className="text-gray-800">${flight.price}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Taxes & fees</span>
                <span className="text-gray-800">$45</span>
              </div>
              <hr />
              <div className="flex justify-between font-semibold text-lg">
                <span className="text-gray-800">Total</span>
                <span className="text-blue-600">${flight.price + 45}</span>
              </div>
            </div>

            <Button
              onClick={onBook}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg font-semibold"
            >
              Continue to Passenger Details
            </Button>

            <p className="text-xs text-gray-500 mt-3 text-center">Free cancellation within 24 hours</p>
          </Card>
        </div>
      </div>
    </div>
  )
}
