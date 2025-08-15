"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeftIcon, UserIcon, BusIcon } from "lucide-react"

interface BusPassengerFormProps {
  bus: any
  passengers: number
  onBack: () => void
}

export function BusPassengerForm({ bus, passengers, onBack }: BusPassengerFormProps) {
  const [passengerData, setPassengerData] = useState(
    Array.from({ length: passengers }, (_, i) => ({
      id: i + 1,
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      seatNumber: "",
      emergencyContact: "",
    })),
  )

  const router = useRouter()

  const handleInputChange = (passengerId: number, field: string, value: string) => {
    setPassengerData((prev) => prev.map((p) => (p.id === passengerId ? { ...p, [field]: value } : p)))
  }

  const handleSubmit = () => {
    console.log("Booking bus with passenger data:", { bus, passengers: passengerData })

    const params = new URLSearchParams({
      type: "bus",
      passengers: passengers.toString(),
      total: ((bus.price + 3) * passengers).toString(),
    })

    router.push(`/confirmation?${params.toString()}`)
  }

  // Generate available seat numbers (simplified)
  const availableSeats = Array.from({ length: bus.seatsAvailable }, (_, i) => `${i + 1}A`)

  return (
    <div>
      <div className="mb-6">
        <Button variant="ghost" onClick={onBack} className="mb-4 text-orange-600 hover:text-orange-700">
          <ArrowLeftIcon className="h-4 w-4 mr-2" />
          Back to Bus Details
        </Button>
        <h1 className="text-3xl font-bold text-gray-800">Passenger Information</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {passengerData.map((passenger, index) => (
            <Card key={passenger.id} className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <UserIcon className="h-5 w-5 text-orange-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">Passenger {index + 1}</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor={`firstName-${passenger.id}`}>First Name</Label>
                  <Input
                    id={`firstName-${passenger.id}`}
                    value={passenger.firstName}
                    onChange={(e) => handleInputChange(passenger.id, "firstName", e.target.value)}
                    className="mt-1"
                    placeholder="Enter first name"
                  />
                </div>
                <div>
                  <Label htmlFor={`lastName-${passenger.id}`}>Last Name</Label>
                  <Input
                    id={`lastName-${passenger.id}`}
                    value={passenger.lastName}
                    onChange={(e) => handleInputChange(passenger.id, "lastName", e.target.value)}
                    className="mt-1"
                    placeholder="Enter last name"
                  />
                </div>
                <div>
                  <Label htmlFor={`email-${passenger.id}`}>Email</Label>
                  <Input
                    id={`email-${passenger.id}`}
                    type="email"
                    value={passenger.email}
                    onChange={(e) => handleInputChange(passenger.id, "email", e.target.value)}
                    className="mt-1"
                    placeholder="Enter email address"
                  />
                </div>
                <div>
                  <Label htmlFor={`phone-${passenger.id}`}>Phone Number</Label>
                  <Input
                    id={`phone-${passenger.id}`}
                    type="tel"
                    value={passenger.phone}
                    onChange={(e) => handleInputChange(passenger.id, "phone", e.target.value)}
                    className="mt-1"
                    placeholder="Enter phone number"
                  />
                </div>
                <div>
                  <Label htmlFor={`seat-${passenger.id}`}>Preferred Seat</Label>
                  <select
                    id={`seat-${passenger.id}`}
                    value={passenger.seatNumber}
                    onChange={(e) => handleInputChange(passenger.id, "seatNumber", e.target.value)}
                    className="w-full mt-1 h-10 border border-gray-200 rounded-md focus:border-orange-700 focus:ring-orange-700 bg-white px-3"
                  >
                    <option value="">Select seat (optional)</option>
                    {availableSeats.slice(0, 10).map((seat) => (
                      <option key={seat} value={seat}>
                        Seat {seat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label htmlFor={`emergency-${passenger.id}`}>Emergency Contact</Label>
                  <Input
                    id={`emergency-${passenger.id}`}
                    value={passenger.emergencyContact}
                    onChange={(e) => handleInputChange(passenger.id, "emergencyContact", e.target.value)}
                    className="mt-1"
                    placeholder="Emergency contact number"
                  />
                </div>
              </div>
            </Card>
          ))}

          {/* Additional Services */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Additional Services</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3">
                <input type="checkbox" className="rounded border-gray-300" />
                <span className="text-gray-700">Extra luggage (+$15)</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" className="rounded border-gray-300" />
                <span className="text-gray-700">Travel insurance (+$8)</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" className="rounded border-gray-300" />
                <span className="text-gray-700">Priority boarding (+$5)</span>
              </label>
            </div>
          </Card>
        </div>

        {/* Booking Summary */}
        <div>
          <Card className="p-6 sticky top-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Bus Summary</h3>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <BusIcon className="h-5 w-5 text-orange-600" />
                <div>
                  <p className="font-semibold text-gray-800">{bus.operator}</p>
                  <p className="text-sm text-gray-600">{bus.busNumber}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600">
                  {bus.departure.city} → {bus.arrival.city}
                </p>
                <p className="text-sm text-gray-600">
                  {bus.departure.time} - {bus.arrival.time}
                </p>
                <p className="text-sm text-gray-600">{bus.busType} Bus</p>
              </div>
              <hr />
              <div className="flex justify-between">
                <span className="text-gray-600">Base fare × {passengers}</span>
                <span className="text-gray-800">${bus.price * passengers}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Booking fees</span>
                <span className="text-gray-800">${3 * passengers}</span>
              </div>
              <hr />
              <div className="flex justify-between font-semibold text-lg">
                <span className="text-gray-800">Total</span>
                <span className="text-orange-600">${(bus.price + 3) * passengers}</span>
              </div>
            </div>

            <Button
              onClick={handleSubmit}
              className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 text-lg font-semibold"
            >
              Complete Booking
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
