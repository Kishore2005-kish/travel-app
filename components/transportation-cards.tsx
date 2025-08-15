"use client"

import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { TrainIcon, PlaneIcon, BusIcon } from "lucide-react"

export function TransportationCards() {
  const router = useRouter()

  const transportTypes = [
    {
      icon: TrainIcon,
      title: "Train",
      description: "Comfortable and scenic rail journeys",
      color: "bg-green-100 text-green-700 border-green-200",
      hoverColor: "hover:bg-green-200 hover:shadow-lg hover:-translate-y-1",
      route: "/trains",
    },
    {
      icon: PlaneIcon,
      title: "Flight",
      description: "Fast and convenient air travel",
      color: "bg-blue-100 text-blue-700 border-blue-200",
      hoverColor: "hover:bg-blue-200 hover:shadow-lg hover:-translate-y-1",
      route: "/flights",
    },
    {
      icon: BusIcon,
      title: "Bus",
      description: "Affordable ground transportation",
      color: "bg-orange-100 text-orange-700 border-orange-200",
      hoverColor: "hover:bg-orange-200 hover:shadow-lg hover:-translate-y-1",
      route: "/buses",
    },
  ]

  const handleCardClick = (route: string) => {
    router.push(route)
  }

  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">Choose Your Ride</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {transportTypes.map((transport) => {
          const IconComponent = transport.icon
          return (
            <Card
              key={transport.title}
              className={`p-6 cursor-pointer transition-all duration-300 ${transport.color} ${transport.hoverColor} border-2`}
              onClick={() => handleCardClick(transport.route)}
            >
              <div className="text-center">
                <div className="mb-4 flex justify-center">
                  <IconComponent className="h-12 w-12" />
                </div>
                <h3 className="text-xl font-bold mb-2">{transport.title}</h3>
                <p className="text-sm opacity-80">{transport.description}</p>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
