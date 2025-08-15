"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { BusResults } from "@/components/bus-results"
import { BusDetails } from "@/components/bus-details"
import { BusPassengerForm } from "@/components/bus-passenger-form"

export default function BusesPage() {
  const searchParams = useSearchParams()
  const [currentStep, setCurrentStep] = useState<"results" | "details" | "passengers">("results")
  const [selectedBus, setSelectedBus] = useState<any>(null)
  const [searchData, setSearchData] = useState({
    from: searchParams.get("from") || "",
    to: searchParams.get("to") || "",
    departure: searchParams.get("departure") || "",
    passengers: searchParams.get("passengers") || "1",
  })

  const handleBusSelect = (bus: any) => {
    setSelectedBus(bus)
    setCurrentStep("details")
  }

  const handleBookBus = () => {
    setCurrentStep("passengers")
  }

  const handleBackToResults = () => {
    setCurrentStep("results")
    setSelectedBus(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {currentStep === "results" && <BusResults searchData={searchData} onBusSelect={handleBusSelect} />}

        {currentStep === "details" && selectedBus && (
          <BusDetails bus={selectedBus} onBook={handleBookBus} onBack={handleBackToResults} />
        )}

        {currentStep === "passengers" && selectedBus && (
          <BusPassengerForm
            bus={selectedBus}
            passengers={Number.parseInt(searchData.passengers)}
            onBack={() => setCurrentStep("details")}
          />
        )}
      </main>
    </div>
  )
}
