"use client"

import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { BookingConfirmation } from "@/components/booking-confirmation"

export default function ConfirmationPage() {
  const searchParams = useSearchParams()

  // Parse booking data from URL parameters (in real app, this would come from a booking API)
  const bookingData = {
    type: searchParams.get("type") || "flight",
    bookingReference: searchParams.get("ref") || "TH" + Math.random().toString(36).substr(2, 8).toUpperCase(),
    passengers: Number.parseInt(searchParams.get("passengers") || "1"),
    totalAmount: Number.parseInt(searchParams.get("total") || "299"),
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <BookingConfirmation bookingData={bookingData} />
      </main>
    </div>
  )
}
