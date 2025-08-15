"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { TrainResults } from "@/components/train-results"
import { TrainDetails } from "@/components/train-details"
import { TrainPassengerForm } from "@/components/train-passenger-form"

export default function TrainsPage() {
  const searchParams = useSearchParams()
  const [currentStep, setCurrentStep] = useState<"results" | "details" | "passengers">("results")
  const [selectedTrain, setSelectedTrain] = useState<any>(null)
  const [searchData, setSearchData] = useState({
    from: searchParams.get("from") || "",
    to: searchParams.get("to") || "",
    departure: searchParams.get("departure") || "",
    passengers: searchParams.get("passengers") || "1",
  })

  const handleTrainSelect = (train: any) => {
    setSelectedTrain(train)
    setCurrentStep("details")
  }

  const handleBookTrain = () => {
    setCurrentStep("passengers")
  }

  const handleBackToResults = () => {
    setCurrentStep("results")
    setSelectedTrain(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {currentStep === "results" && <TrainResults searchData={searchData} onTrainSelect={handleTrainSelect} />}

        {currentStep === "details" && selectedTrain && (
          <TrainDetails train={selectedTrain} onBook={handleBookTrain} onBack={handleBackToResults} />
        )}

        {currentStep === "passengers" && selectedTrain && (
          <TrainPassengerForm
            train={selectedTrain}
            passengers={Number.parseInt(searchData.passengers)}
            onBack={() => setCurrentStep("details")}
          />
        )}
      </main>
    </div>
  )
}
