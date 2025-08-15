"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { FlightResults } from "@/components/flight-results"
import { FlightDetails } from "@/components/flight-details"
import { PassengerForm } from "@/components/passenger-form"

export default function FlightsPage() {
  const searchParams = useSearchParams()
  const [currentStep, setCurrentStep] = useState<"results" | "details" | "passengers">("results")
  const [selectedFlight, setSelectedFlight] = useState<any>(null)
  const [searchData, setSearchData] = useState({
    from: searchParams.get("from") || "",
    to: searchParams.get("to") || "",
    departure: searchParams.get("departure") || "",
    passengers: searchParams.get("passengers") || "1",
  })

  const handleFlightSelect = (flight: any) => {
    setSelectedFlight(flight)
    setCurrentStep("details")
  }

  const handleBookFlight = () => {
    setCurrentStep("passengers")
  }

  const handleBackToResults = () => {
    setCurrentStep("results")
    setSelectedFlight(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-sky-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {currentStep === "results" && <FlightResults searchData={searchData} onFlightSelect={handleFlightSelect} />}

        {currentStep === "details" && selectedFlight && (
          <FlightDetails flight={selectedFlight} onBook={handleBookFlight} onBack={handleBackToResults} />
        )}

        {currentStep === "passengers" && selectedFlight && (
          <PassengerForm
            flight={selectedFlight}
            passengers={Number.parseInt(searchData.passengers)}
            onBack={() => setCurrentStep("details")}
          />
        )}
      </main>
    </div>
  )
}
