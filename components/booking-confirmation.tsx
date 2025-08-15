"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  CheckCircleIcon,
  PlaneIcon,
  TrainIcon,
  BusIcon,
  CalendarIcon,
  DownloadIcon,
  MailIcon,
  PrinterIcon,
  HomeIcon,
} from "lucide-react"
import { useRouter } from "next/navigation"

interface BookingConfirmationProps {
  bookingData: {
    type: string
    bookingReference: string
    passengers: number
    totalAmount: number
  }
}

export function BookingConfirmation({ bookingData }: BookingConfirmationProps) {
  const router = useRouter()
  const [emailSent, setEmailSent] = useState(false)

  const getTransportIcon = () => {
    switch (bookingData.type) {
      case "flight":
        return PlaneIcon
      case "train":
        return TrainIcon
      case "bus":
        return BusIcon
      default:
        return PlaneIcon
    }
  }

  const getTransportColor = () => {
    switch (bookingData.type) {
      case "flight":
        return "text-blue-600 bg-blue-100"
      case "train":
        return "text-green-600 bg-green-100"
      case "bus":
        return "text-orange-600 bg-orange-100"
      default:
        return "text-blue-600 bg-blue-100"
    }
  }

  const getTransportName = () => {
    return bookingData.type.charAt(0).toUpperCase() + bookingData.type.slice(1)
  }

  const handleEmailConfirmation = () => {
    // In real app, this would send an email
    setEmailSent(true)
    setTimeout(() => setEmailSent(false), 3000)
  }

  const handleDownloadPDF = () => {
    // In real app, this would generate and download a PDF
    alert("PDF download would start here (demo)")
  }

  const handlePrint = () => {
    const printWindow = window.open("", "_blank")
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Travel Ticket - ${bookingData.bookingReference}</title>
          <style>
            body { 
              font-family: Arial, sans-serif; 
              margin: 20px; 
              background: white;
              color: black;
            }
            .ticket {
              border: 2px solid #333;
              border-radius: 10px;
              padding: 20px;
              max-width: 600px;
              margin: 0 auto;
              background: white;
            }
            .header {
              text-align: center;
              border-bottom: 2px dashed #ccc;
              padding-bottom: 15px;
              margin-bottom: 15px;
            }
            .logo {
              font-size: 24px;
              font-weight: bold;
              color: #059669;
              margin-bottom: 5px;
            }
            .ticket-type {
              background: ${bookingData.type === "flight" ? "#3B82F6" : bookingData.type === "train" ? "#059669" : "#EA580C"};
              color: white;
              padding: 5px 15px;
              border-radius: 20px;
              display: inline-block;
              font-size: 14px;
              margin-bottom: 10px;
            }
            .booking-ref {
              font-size: 20px;
              font-weight: bold;
              letter-spacing: 2px;
              background: #f3f4f6;
              padding: 10px;
              border-radius: 5px;
              margin: 10px 0;
            }
            .details {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 15px;
              margin: 20px 0;
            }
            .detail-item {
              border-bottom: 1px solid #e5e7eb;
              padding-bottom: 8px;
            }
            .detail-label {
              font-size: 12px;
              color: #6b7280;
              text-transform: uppercase;
            }
            .detail-value {
              font-weight: bold;
              font-size: 14px;
              margin-top: 2px;
            }
            .route {
              text-align: center;
              font-size: 18px;
              font-weight: bold;
              margin: 20px 0;
              padding: 15px;
              background: #f9fafb;
              border-radius: 8px;
            }
            .instructions {
              margin-top: 20px;
              padding-top: 15px;
              border-top: 2px dashed #ccc;
              font-size: 12px;
              color: #6b7280;
            }
            .qr-placeholder {
              width: 80px;
              height: 80px;
              background: #f3f4f6;
              border: 2px dashed #ccc;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 10px;
              color: #6b7280;
              margin: 0 auto;
            }
            @media print {
              body { margin: 0; }
              .ticket { border: 2px solid #000; }
            }
          </style>
        </head>
        <body>
          <div class="ticket">
            <div class="header">
              <div class="logo">TravelBooking India</div>
              <div class="ticket-type">${getTransportName()} Ticket</div>
              <div class="booking-ref">${bookingData.bookingReference}</div>
            </div>
            
            <div class="route">
              Mumbai → Delhi
            </div>
            
            <div class="details">
              <div class="detail-item">
                <div class="detail-label">Passengers</div>
                <div class="detail-value">${bookingData.passengers}</div>
              </div>
              <div class="detail-item">
                <div class="detail-label">Total Amount</div>
                <div class="detail-value">₹${(bookingData.totalAmount * 83).toLocaleString("en-IN")}</div>
              </div>
              <div class="detail-item">
                <div class="detail-label">Booking Date</div>
                <div class="detail-value">${new Date().toLocaleDateString("en-IN")}</div>
              </div>
              <div class="detail-item">
                <div class="detail-label">Status</div>
                <div class="detail-value">CONFIRMED</div>
              </div>
              <div class="detail-item">
                <div class="detail-label">Departure</div>
                <div class="detail-value">Today 08:30 AM</div>
              </div>
              <div class="detail-item">
                <div class="detail-label">Seat/Platform</div>
                <div class="detail-value">${bookingData.type === "flight" ? "Gate will be announced" : bookingData.type === "train" ? "Platform 3" : "Bay 7"}</div>
              </div>
            </div>
            
            <div style="text-align: center; margin: 20px 0;">
              <div class="qr-placeholder">QR CODE</div>
              <div style="font-size: 10px; margin-top: 5px; color: #6b7280;">Scan for mobile check-in</div>
            </div>
            
            <div class="instructions">
              <strong>Important Instructions:</strong><br>
              • Please arrive ${bookingData.type === "flight" ? "2 hours" : bookingData.type === "train" ? "30 minutes" : "15 minutes"} before departure<br>
              • Carry valid government-issued photo ID for all passengers<br>
              • This ticket is non-transferable and must be presented during travel<br>
              • For assistance, call: 1800-123-TRAVEL (toll-free)<br>
              • Visit: www.travelbooking.in for online check-in
            </div>
          </div>
        </body>
        </html>
      `)
      printWindow.document.close()
      printWindow.print()
    }
  }

  const TransportIcon = getTransportIcon()

  return (
    <div className="max-w-4xl mx-auto">
      {/* Success Header */}
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircleIcon className="h-12 w-12 text-green-600" />
        </div>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Booking Confirmed!</h1>
        <p className="text-xl text-gray-600">Your {bookingData.type} has been successfully booked</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Booking Reference */}
          <Card className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getTransportColor()}`}>
                <TransportIcon className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-800">Booking Reference</h2>
                <p className="text-gray-600">{getTransportName()} Booking</p>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg mb-4">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">Reference Number</p>
                <p className="text-3xl font-bold text-gray-800 tracking-wider">{bookingData.bookingReference}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Passengers</p>
                <p className="font-semibold text-gray-800">{bookingData.passengers}</p>
              </div>
              <div>
                <p className="text-gray-600">Total Paid</p>
                <p className="font-semibold text-gray-800">₹{(bookingData.totalAmount * 83).toLocaleString("en-IN")}</p>
              </div>
              <div>
                <p className="text-gray-600">Booking Date</p>
                <p className="font-semibold text-gray-800">{new Date().toLocaleDateString("en-IN")}</p>
              </div>
              <div>
                <p className="text-gray-600">Status</p>
                <Badge className="bg-green-100 text-green-800">Confirmed</Badge>
              </div>
            </div>
          </Card>

          {/* Trip Details */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Trip Details</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <CalendarIcon className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-semibold text-gray-800">Departure</p>
                  <p className="text-gray-600">Today at 08:30 AM</p>
                  <p className="text-sm text-gray-500">Mumbai → Delhi</p>
                </div>
              </div>

              {bookingData.type === "flight" && (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">Flight Information</h4>
                  <p className="text-sm text-blue-700">Please arrive at the airport 2 hours before departure</p>
                  <p className="text-sm text-blue-700">Web check-in opens 48 hours before your flight</p>
                  <p className="text-sm text-blue-700">Carry valid government-issued photo ID (Aadhaar/PAN/Passport)</p>
                </div>
              )}

              {bookingData.type === "train" && (
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-2">Train Information</h4>
                  <p className="text-sm text-green-700">Please arrive at the station 30 minutes before departure</p>
                  <p className="text-sm text-green-700">Your e-tickets are valid for travel - no need to print</p>
                  <p className="text-sm text-green-700">Carry valid government-issued photo ID for verification</p>
                </div>
              )}

              {bookingData.type === "bus" && (
                <div className="bg-orange-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-orange-800 mb-2">Bus Information</h4>
                  <p className="text-sm text-orange-700">Please arrive at the terminal 15 minutes before departure</p>
                  <p className="text-sm text-orange-700">Show your booking reference to the conductor</p>
                  <p className="text-sm text-orange-700">Carry valid government-issued photo ID</p>
                </div>
              )}
            </div>
          </Card>

          {/* Important Information */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Important Information</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-gray-400 rounded-full mt-2"></div>
                <p className="text-gray-700">
                  Please bring a valid government-issued photo ID (Aadhaar, PAN, Passport, Driving License)
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-gray-400 rounded-full mt-2"></div>
                <p className="text-gray-700">Free cancellation available up to 24 hours before departure</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-gray-400 rounded-full mt-2"></div>
                <p className="text-gray-700">Changes to your booking may incur additional fees as per policy</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-gray-400 rounded-full mt-2"></div>
                <p className="text-gray-700">Contact customer support at 1800-123-TRAVEL (toll-free) for assistance</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Actions Sidebar */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Booking Actions</h3>
            <div className="space-y-3">
              <Button
                onClick={handleEmailConfirmation}
                className="w-full justify-start bg-transparent"
                variant="outline"
                disabled={emailSent}
              >
                <MailIcon className="h-4 w-4 mr-2" />
                {emailSent ? "Email Sent!" : "Email Confirmation"}
              </Button>

              <Button onClick={handleDownloadPDF} className="w-full justify-start bg-transparent" variant="outline">
                <DownloadIcon className="h-4 w-4 mr-2" />
                Download PDF
              </Button>

              <Button onClick={handlePrint} className="w-full justify-start bg-transparent" variant="outline">
                <PrinterIcon className="h-4 w-4 mr-2" />
                Print Ticket
              </Button>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Next Steps</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-xs">
                  1
                </div>
                <p className="text-gray-700">Save your booking reference</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-xs">
                  2
                </div>
                <p className="text-gray-700">Complete online check-in</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-xs">
                  3
                </div>
                <p className="text-gray-700">Arrive early with valid ID</p>
              </div>
            </div>
          </Card>

          <Button onClick={() => router.push("/")} className="w-full bg-green-600 hover:bg-green-700 text-white">
            <HomeIcon className="h-4 w-4 mr-2" />
            Book Another Trip
          </Button>
        </div>
      </div>
    </div>
  )
}
