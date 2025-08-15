"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeftIcon, UserIcon, TrainIcon } from "lucide-react"

interface TrainPassengerFormProps {
  train: any
  passengers: number
  onBack: () => void
}

export function TrainPassengerForm({ train, passengers, onBack }: TrainPassengerFormProps) {
  const [passengerData, setPassengerData] = useState(
    Array.from({ length: passengers }, (_, i) => ({
      id: i + 1,
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      seatPreference: "Window",
    })),
  )

  const router = useRouter()

  const handleInputChange = (passengerId: number, field: string, value: string) => {
    setPassengerData((prev) => prev.map((p) => (p.id === passengerId ? { ...p, [field]: value } : p)))
  }

  const handleSubmit = () => {
    console.log("Booking train with passenger data:", { train, passengers: passengerData })

    const selectedClass = train.classes.find((c: any) => c.available) || train.classes[0]
    const params = new URLSearchParams({
      type: "train",
      passengers: passengers.toString(),
      total: ((selectedClass.price + 5) * passengers).toString(),
    })

    router.push(`/confirmation?${params.toString()}`)
  }

  const selectedClass = train.classes.find((c: any) => c.available) || train.classes[0]

  return (
    <div>
      <div className="mb-6">
        <Button variant="ghost" onClick={onBack} className="mb-4 text-green-600 hover:text-green-700">
          <ArrowLeftIcon className="h-4 w-4 mr-2" />
          Back to Train Details
        </Button>
        <h1 className="text-3xl font-bold text-gray-800">Passenger Information</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {passengerData.map((passenger, index) => (
            <Card key={passenger.id} className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <UserIcon className="h-5 w-5 text-green-600" />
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
                <div className="md:col-span-2">
                  <Label htmlFor={`seatPref-${passenger.id}`}>Seat Preference</Label>
                  <select
                    id={`seatPref-${passenger.id}`}
                    value={passenger.seatPreference}
                    onChange={(e) => handleInputChange(passenger.id, "seatPreference", e.target.value)}
                    className="w-full mt-1 h-10 border border-gray-200 rounded-md focus:border-green-700 focus:ring-green-700 bg-white px-3"
                  >
                    <option value="Window">Window Seat</option>
                    <option value="Aisle">Aisle Seat</option>
                    <option value="No Preference">No Preference</option>
                  </select>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Booking Summary */}
        <div>
          <Card className="p-6 sticky top-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Train Summary</h3>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <TrainIcon className="h-5 w-5 text-green-600" />
                <div>
                  <p className="font-semibold text-gray-800">{train.operator}</p>
                  <p className="text-sm text-gray-600">{train.trainNumber}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600">
                  {train.departure.city} → {train.arrival.city}
                </p>
                <p className="text-sm text-gray-600">
                  {train.departure.time} - {train.arrival.time}
                </p>
                <p className="text-sm text-gray-600">{selectedClass.name} Class</p>
              </div>
              <hr />
              <div className="flex justify-between">
                <span className="text-gray-600">Base fare × {passengers}</span>
                <span className="text-gray-800">${selectedClass.price * passengers}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Booking fees</span>
                <span className="text-gray-800">${5 * passengers}</span>
              </div>
              <hr />
              <div className="flex justify-between font-semibold text-lg">
                <span className="text-gray-800">Total</span>
                <span className="text-green-600">${(selectedClass.price + 5) * passengers}</span>
              </div>
            </div>

            <Button
              onClick={handleSubmit}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 text-lg font-semibold"
            >
              Complete Booking
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
