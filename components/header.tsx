import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-green-700 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">T</span>
          </div>
          <span className="text-xl font-bold text-gray-800">TravelHub</span>
        </div>

        <nav className="hidden md:flex items-center space-x-6">
          <a href="#" className="text-gray-600 hover:text-green-700 transition-colors">
            My Trips
          </a>
          <a href="#" className="text-gray-600 hover:text-green-700 transition-colors">
            Support
          </a>
          <Button
            variant="outline"
            className="border-green-700 text-green-700 hover:bg-green-700 hover:text-white bg-transparent"
          >
            Sign In
          </Button>
        </nav>
      </div>
    </header>
  )
}
