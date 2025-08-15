import { SearchInterface } from "@/components/search-interface"
import { TransportationCards } from "@/components/transportation-cards"
import { Header } from "@/components/header"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-lime-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4 font-sans">Your Journey Starts Here</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Effortlessly book trains, flights, and buses all in one place.
          </p>
        </div>

        <SearchInterface />
        <TransportationCards />
      </main>
    </div>
  )
}
