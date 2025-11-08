"use client"

import { use } from "react"
import { useRouter } from "next/navigation"
import { Star } from "lucide-react"
import Image from "next/image"
import { PageHeader } from "@/components/header/pageHeader"
import { DUMMY_TRIPS } from "@/lib/trips-data"
import type { Trip } from "@/types/trip-types"

// This will be coming from API data source later
const getTripById = (id: string): Trip | null => {
  return DUMMY_TRIPS.find(trip => trip.id === id) || null
}

export default function TripDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const router = useRouter()
  const { id } = use(params)
  const trip = getTripById(id)

  if (!trip) {
    return (
      <div className="min-h-screen bg-gray-100 p-6 md:p-8 lg:p-12">
        <div className="max-w-7xl mx-auto space-y-6">
          <PageHeader 
            title="Trip Details" 
            tagline="Even pearls need polish breaks" 
          />
          <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
            <p className="text-xl text-gray-600">Trip not found</p>
          </div>
        </div>
      </div>
    )
  }

  const getStatusDisplay = () => {
    switch (trip.status) {
      case "ongoing":
        return { text: "In Progress", color: "bg-blue-100 text-blue-700" }
      case "past":
        return { text: "Completed", color: "bg-green-100 text-green-700" }
      case "cancelled":
        return { text: "Cancelled", color: "bg-red-100 text-red-700" }
      case "scheduled":
        return { text: "Scheduled", color: "bg-purple-100 text-purple-700" }
      default:
        return { text: trip.status, color: "bg-gray-100 text-gray-700" }
    }
  }

  const statusDisplay = getStatusDisplay()

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <PageHeader 
          title="Trip Details" 
          tagline="Even pearls need polish breaks" 
        />

        {/* Driver and Rider Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Driver's Details */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              Driver's Details
            </h3>
            <div className="flex gap-4">
              <div className="relative h-32 w-32 rounded-2xl overflow-hidden flex-shrink-0 bg-gray-200">
                <Image
                  src={trip.driver.image}
                  alt={trip.driver.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-center space-y-3">
                <div className="flex items-center gap-2">
                  <h4 className="text-xl font-bold text-gray-900">
                    {trip.driver.name}
                  </h4>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-orange-400 text-orange-400" />
                    <span className="text-sm font-semibold">
                      {trip.rating || 4.5}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  <div>
                    <p className="text-sm text-gray-600">Category</p>
                    <p className="text-sm font-bold text-gray-900">
                      {trip.category}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Car</p>
                    <p className="text-sm font-bold text-gray-900">
                      {trip.carType || "Toyota Camry"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Rider's Details */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              Rider's Details
            </h3>
            <div className="flex gap-4">
              <div className="relative h-32 w-32 rounded-2xl overflow-hidden flex-shrink-0 bg-gray-200">
                <Image
                  src={trip.rider.image}
                  alt={trip.rider.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-center space-y-3">
                <div className="flex items-center gap-2">
                  <h4 className="text-xl font-bold text-gray-900">
                    {trip.rider.name}
                  </h4>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-orange-400 text-orange-400" />
                    <span className="text-sm font-semibold">
                      {trip.rating || 4.5}
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="text-sm font-bold text-gray-900">
                      {trip.riderEmail || "rider@example.com"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Phone Number</p>
                    <p className="text-sm font-bold text-gray-900">
                      {trip.riderPhone || "09033546568"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ride Details */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-6">
            Ride Details
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Trip Type</p>
              <p className="text-base font-bold text-gray-900">
                {trip.tripType || "Short Distance"}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Distance</p>
              <p className="text-base font-bold text-gray-900">
                {trip.distance || "5km"}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Time Spent</p>
              <p className="text-base font-bold text-gray-900">
                {trip.timeSpent || "1:05:34"}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Amount</p>
              <p className="text-base font-bold text-gray-900">
                {trip.price.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Payment Method</p>
              <p className="text-base font-bold text-gray-900">
                {trip.paymentMethod || "Wallet"}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Status</p>
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${statusDisplay.color}`}
              >
                {statusDisplay.text}
              </span>
            </div>
          </div>
        </div>

        {/* Ongoing Trip Section */}
        {trip.status === "ongoing" && (
          <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 md:p-10 space-y-8">
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#11294C]">
              Trip Details
            </h3>

            {/* Destinations */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-gray-600 mb-2">Pick up point</p>
                <p className="text-base font-bold text-gray-900">
                  {trip.pickupPoint || "Bank of Industry, Alagbaka Akure"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Destination 1</p>
                <p className="text-base font-bold text-gray-900">
                  {trip.destination1 || "State library, Adegbola bus stop, Akure"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Destination 2</p>
                <p className="text-base font-bold text-gray-900">
                  {trip.destination2 || "Fingerprint Hotel, Oba ile Akure"}
                </p>
              </div>
            </div>

            {/* Status Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 items-center">
              <div>
                <p className="text-sm text-gray-600 mb-2">Expected Time of Arrival</p>
                <p className="text-base font-bold text-gray-900">
                  {trip.eta || "30 Mins"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Distance Remaining</p>
                <p className="text-base font-bold text-gray-900">
                  {trip.distanceRemaining || "23.45 Km"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Status</p>
                <p className="text-base font-bold text-[#1C6D02]">
                  Trip in Progress
                </p>
              </div>
              <div className="flex sm:justify-end">
                <button className="bg-[#11294C] hover:bg-[#11294C]/90 text-white px-6 py-2.5 rounded-lg font-semibold transition-colors w-full sm:w-auto">
                  Track Trip
                </button>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden">
              <Image
                src={trip.mapImage || "/assets/map.png"}
                alt="Trip Route Map"
                width={1200}
                height={400}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        )}

        {/* Scheduled Trip Section */}
        {trip.status === "scheduled" && (
          <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 md:p-10 space-y-8">
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#11294C]">
              Trip Details
            </h3>

            {/* First Row - Destinations */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-gray-600 mb-2">Pick up point</p>
                <p className="text-base font-bold text-gray-900">
                  {trip.pickupPoint || "Bank of Industry, Alagbaka Akure"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Destination 1</p>
                <p className="text-base font-bold text-gray-900">
                  {trip.destination1 || "State library, Adegbola bus stop, Akure"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Destination 2</p>
                <p className="text-base font-bold text-gray-900">
                  {trip.destination2 || "Fingerprint Hotel, Oba ile Akure"}
                </p>
              </div>
            </div>

            {/* Second Row - Schedule Info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-gray-600 mb-2">Pick up time</p>
                <p className="text-base font-bold text-gray-900">
                  {trip.pickupTime || "10:30 AM"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Pick up date</p>
                <p className="text-base font-bold text-gray-900">
                  {trip.pickupDate || "March 25, 2025"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Scheduled Note</p>
                <p className="text-base font-bold text-gray-900">
                  {trip.scheduledNote || "Call me when you get to the bustop"}
                </p>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden">
              <Image
                src={trip.mapImage || "/assets/map.png"}
                alt="Trip Route Map"
                width={1200}
                height={400}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        )}

        {/* Past Trip Section */}
        {trip.status === "past" && (
          <>
            
            {/* Ratings Section */}
            <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 md:p-10 space-y-8">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#11294C]">
                Ride Rating & Comments
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Driver Rating */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <p className="text-base text-gray-700">Driver's Rating</p>
                    <Star className="h-4 w-4 fill-orange-400 text-orange-400" />
                    <p className="text-base font-bold text-gray-900">
                      {trip.driverRating || "4.5"}
                    </p>
                  </div>
                  <div>
                    <p className="text-base text-gray-700 mb-2">Driver's Comment</p>
                    <p className="text-base font-semibold text-gray-900 leading-relaxed">
                      {trip.driverComment ||
                        "Lorem ipsum dolor sit amet consectetur. Ultrices lectus justo nulla varius. Augue et arcu vestibulum diam nec. Ut feugiat pellentesque vel ut. Lobortis in suscipit diam viverra facilisis consequat."}
                    </p>
                  </div>
                </div>

                {/* Rider Rating */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <p className="text-base text-gray-700">Rider's Rating</p>
                    <Star className="h-4 w-4 fill-orange-400 text-orange-400" />
                    <p className="text-base font-bold text-gray-900">
                      {trip.riderRating || "4.5"}
                    </p>
                  </div>
                  <div>
                    <p className="text-base text-gray-700 mb-2">Rider's Comment</p>
                    <p className="text-base font-semibold text-gray-900 leading-relaxed">
                      {trip.riderComment ||
                        "Lorem ipsum dolor sit amet consectetur. Ultrices lectus justo nulla varius. Augue et arcu vestibulum diam nec. Ut feugiat pellentesque vel ut. Lobortis in suscipit diam viverra facilisis consequat."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Trip Route */}
            <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 md:p-10 space-y-8">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#11294C]">
                Trip Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-2">Pick up point</p>
                  <p className="text-base font-bold text-gray-900">
                    {trip.pickupPoint || "Bank of Industry, Alagbaka Akure"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">Destination 1</p>
                  <p className="text-base font-bold text-gray-900">
                    {trip.destination1 || "State library, Adegbola bus stop, Akure"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">Destination 2</p>
                  <p className="text-base font-bold text-gray-900">
                    {trip.destination2 || "Fingerprint Hotel, Oba ile Akure"}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden">
                <Image
                  src={trip.mapImage || "/assets/map.png"}
                  alt="Trip Route Map"
                  width={1200}
                  height={400}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </>
        )}

        {/* Cancelled Trip Section */}
        {trip.status === "cancelled" && (
          <>
            
            {/* Cancellation Info */}
            <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 md:p-10 space-y-6">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#11294C]">
                Ride Cancelled
              </h3>

              <div>
                <p className="text-base text-gray-700">
                  Ride Cancelled by:{" "}
                  <span className="font-bold text-gray-900">
                    {trip.cancelledBy || "Rider"}
                  </span>
                </p>
              </div>

              <div>
                <p className="text-base text-gray-700 mb-2">
                  Reason for cancellation
                </p>
                <p className="text-base font-semibold text-gray-900 leading-relaxed">
                  {trip.cancelReason ||
                    "Lorem ipsum dolor sit amet consectetur. Ultrices lectus justo nulla varius sit netus felis. In dui vitae id sed libero ornare faucibus lectus. Proin vel cursus lobortis pellentesque. Eget sed nulla fermentum consequat sed in. Facilisi sed felis laoreet aliquam consequat feugiat."}
                </p>
              </div>
            </div>
            
            {/* Trip Route */}
            <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 md:p-10 space-y-8">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#11294C]">
                Trip Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-2">Pick up point</p>
                  <p className="text-base font-bold text-gray-900">
                    {trip.pickupPoint || "Bank of Industry, Alagbaka Akure"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">Destination 1</p>
                  <p className="text-base font-bold text-gray-900">
                    {trip.destination1 || "State library, Adegbola bus stop, Akure"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">Destination 2</p>
                  <p className="text-base font-bold text-gray-900">
                    {trip.destination2 || "Fingerprint Hotel, Oba ile Akure"}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden">
                <Image
                  src={trip.mapImage || "/assets/map.png"}
                  alt="Trip Route Map"
                  width={1200}
                  height={400}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}