"use client"

import React, { use, useState } from "react"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  Star,
  Sparkles,
  MapPin,
  Route,
  Wallet,
  Ban,
  Car,
  Search,
  ChevronDown,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import getRiderById from "@/lib/riders-data"
import { PageHeader } from "@/components/header/pageHeader"


interface Trip {
  id: string
  driver: string
  destination: string
  date: string
  price: string
  rating: number
  status: "Open" | "Completed" | "Cancelled"
}

interface SupportTicket {
  id: string
  subject: string
  date: string
  status: "Open" | "Closed" | "Cancelled"
}

interface DriverComplaint {
  id: string
  complaint: string
  subject: string
  date: string
  status: "Open" | "Completed" | "Pending"
}

interface SuspensionHistory {
  id: string
  reason: string
  date: string
  duration: string
  status: "Open" | "Completed" | "Pending"
}

const sampleTrips: Trip[] = [
  {
    id: "#34784",
    driver: "Rita Anjorin",
    destination: "Ikeja City Mall, Ikeja Lagos.",
    date: "20 Jun,2025",
    price: "13,560",
    rating: 4.5,
    status: "Open",
  },
  {
    id: "#34784",
    driver: "Rita Anjorin",
    destination: "Ikeja City Mall, Ikeja Lagos.",
    date: "20 Jun,2025",
    price: "13,560",
    rating: 4.5,
    status: "Completed",
  },
  {
    id: "#34784",
    driver: "Rita Anjorin",
    destination: "Ikeja City Mall, Ikeja Lagos.",
    date: "20 Jun,2025",
    price: "13,560",
    rating: 4.5,
    status: "Cancelled",
  },
  {
    id: "#34784",
    driver: "Rita Anjorin",
    destination: "Ikeja City Mall, Ikeja Lagos.",
    date: "20 Jun,2025",
    price: "13,560",
    rating: 4.5,
    status: "Completed",
  },
  {
    id: "#34784",
    driver: "Rita Anjorin",
    destination: "Ikeja City Mall, Ikeja Lagos.",
    date: "20 Jun,2025",
    price: "13,560",
    rating: 4.5,
    status: "Completed",
  },
]

const sampleSupportTickets: SupportTicket[] = [
  {
    id: "#34784",
    subject: "Ikeja City Mall, Ikeja Lagos.",
    date: "20 Jun,2025",
    status: "Open",
  },
  {
    id: "#34784",
    subject: "Ikeja City Mall, Ikeja Lagos.",
    date: "20 Jun,2025",
    status: "Closed",
  },
  {
    id: "#34784",
    subject: "Ikeja City Mall, Ikeja Lagos.",
    date: "20 Jun,2025",
    status: "Cancelled",
  },
  {
    id: "#34784",
    subject: "Ikeja City Mall, Ikeja Lagos.",
    date: "20 Jun,2025",
    status: "Closed",
  },
  {
    id: "#34784",
    subject: "Ikeja City Mall, Ikeja Lagos.",
    date: "20 Jun,2025",
    status: "Closed",
  },
]

const sampleDriverComplaints: DriverComplaint[] = [
  {
    id: "#34784",
    complaint: "Jesutofumi James",
    subject: "Too much stop over",
    date: "20 Jun,2025",
    status: "Open",
  },
  {
    id: "#34784",
    complaint: "Tayo Williams",
    subject: "Refused to pay completely",
    date: "20 Jun,2025",
    status: "Completed",
  },
  {
    id: "#34784",
    complaint: "Ibukun Dami",
    subject: "Spoilt my car seat",
    date: "20 Jun,2025",
    status: "Pending",
  },
  {
    id: "#34784",
    complaint: "Akin Ojo",
    subject: "Smelly Cat",
    date: "20 Jun,2025",
    status: "Completed",
  },
  {
    id: "#34784",
    complaint: "Bisi Immanuel",
    subject: "Passenger was rude",
    date: "20 Jun,2025",
    status: "Completed",
  },
]

const sampleSuspensionHistory: SuspensionHistory[] = [
  {
    id: "#34784",
    reason: "Too much stop over",
    date: "20 Jun,2025",
    duration: "Jesutofumi James",
    status: "Open",
  },
  {
    id: "#34784",
    reason: "Refused to pay completely",
    date: "20 Jun,2025",
    duration: "Tayo Williams",
    status: "Completed",
  },
  {
    id: "#34784",
    reason: "Spoilt my car",
    date: "20 Jun,2025",
    duration: "Ibukun Dami",
    status: "Pending",
  },
  {
    id: "#34784",
    reason: "Smelly Cat",
    date: "20 Jun,2025",
    duration: "Akin Ojo",
    status: "Completed",
  },
  {
    id: "#34784",
    reason: "Passanger was rude",
    date: "20 Jun,2025",
    duration: "Bisi Immanuel",
    status: "Completed",
  },
]
// Demo here, will fetch from an API or database later
export default function RiderProfilePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const router = useRouter()
  const { id } = use(params)
  const rider = getRiderById(id)
  const [activeTab, setActiveTab] = useState<
    "trips" | "support" | "complaints" | "history"
  >("trips")
  const onViewProfile = (id: string) => {
    router.push(`/riders/${id}`)
  }

  if (!rider) {
    return (
      <div className="min-h-screen bg-gray-100 p-6 md:p-8 lg:p-12">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.back()} className="h-10 w-10 hover:bg-gray-200">
              <ArrowLeft className="h-6 w-6" />
            </Button>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Riders Profile</h1>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
            <p className="text-xl text-gray-600">Rider not found</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-8 lg:p-12">
      <div className="max-w-[1600px] mx-auto space-y-6">
        {/* Header */}
        <PageHeader 
        title="Riders Profile" 
        tagline="Even pearls need polish breaks" 
      />
        {/* Profile Card */}
        <div className="bg-white w-full rounded-2xl shadow-sm p-6 md:p-8 lg:p-10">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <Avatar className="h-28 w-28 md:h-38 md:w-38 rounded-2xl">
                <AvatarImage src={rider.avatar || "/placeholder.svg"} alt={rider.name} className="object-cover" />
                <AvatarFallback className="text-4xl rounded-2xl">
                  {rider.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
            </div>

            {/* Profile Details */}
            <div className="flex-1 flex flex-col gap-8">
              {/* Name and Actions Row */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <h2 className="text-3xl font-bold text-gray-900">{rider.name}</h2>
                <div className="flex gap-3 sm:flex-shrink-0">
                  <Button
                    variant="outline"
                    className="border-2 border-gray-900 text-gray-900 hover:bg-gray-50 rounded px-6 py-2.5 font-medium bg-white whitespace-nowrap"
                  >
                    Suspend Account
                  </Button>
                  <Button className="bg-red-600 hover:bg-red-700 text-white rounded px-6 py-2.5 font-medium whitespace-nowrap">
                    Delete Account
                  </Button>
                </div>
              </div>

              {/* Contact Information Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 pt-4 gap-x-12 gap-y-6">
                <div className="space-y-1">
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="text-sm font-semibold text-gray-900">{rider.email}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-gray-600">Phone Number</p>
                  <p className="text-sm font-semibold text-gray-900">{rider.phoneNumber}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-gray-600">Rider's ID</p>
                  <p className="text-sm font-semibold text-gray-900">{rider.riderId}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-gray-600">Account created on</p>
                  <p className="text-sm font-semibold text-gray-900">{rider.accountCreated}</p>
                </div>
              </div>

              {/* Status Information Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-gray-200">
                <div className="space-y-1">
                  <p className="text-sm text-gray-600">Status</p>
                  <p className="text-base font-semibold text-green-600">{rider.status}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-gray-600">Last Ride</p>
                  <p className="text-base font-semibold text-gray-900">{rider.lastRide}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-gray-600">Ratings</p>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-orange-400 text-orange-400" />
                    <p className="text-base font-semibold text-gray-900">{rider.rating}</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-gray-600">Reports</p>
                  <p className="text-base font-semibold text-gray-900">{rider.reports}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Riders summary section */}
        <div className="space-y-6">
          <h2 className="text-2xl md:text-3xl pt-4 font-bold text-gray-900">Ride Summary</h2>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Trips Completed */}
            <div className="bg-blue-50 rounded-2xl p-6">
              <p className="text-lg text-gray-700 mb-4">Trips Completed</p>
              <div className="flex items-center gap-4">
                <div className="bg-blue-900 rounded-full p-3">
                  <Car className="h-6 w-6 text-white" />
                </div>
                <p className="text-xl font-bold text-gray-900">{rider.rideSummary.tripsCompleted}</p>
              </div>
            </div>

            {/* Total Amount Spent */}
            <div className="bg-green-50 rounded-2xl p-6">
              <p className="text-lg text-gray-700 mb-4">Total Amount Spent</p>
              <div className="flex items-center gap-4">
                <div className="bg-green-700 rounded-full p-3">
                  <Wallet className="h-6 w-6 text-white" />
                </div>
                <p className="text-xl font-bold text-gray-900">{rider.rideSummary.totalAmountSpent}</p>
              </div>
            </div>

            {/* Cancellation Rate */}
            <div className="bg-[#F0E6E7] rounded-2xl p-6">
              <p className="text-lg text-gray-700 mb-4">Cancellation Rate</p>
              <div className="flex items-center gap-4">
                <div className="bg-red-600 rounded-full p-3">
                  <Ban className="h-6 w-6 text-white" />
                </div>
                <p className="text-xl font-bold text-gray-900">{rider.rideSummary.cancellationRate}</p>
              </div>
            </div>

            {/* Average Rating */}
            <div className="bg-[#FCF7E7] rounded-2xl p-6">
              <p className="text-lg text-gray-700 mb-4">Average Rating</p>
              <div className="flex items-center gap-4">
                <div className="bg-yellow-500 rounded-full p-3">
                  <Star className="h-6 w-6 text-white fill-white" />
                </div>
                <p className="text-xl font-bold text-gray-900">{rider.rideSummary.averageRating}</p>
              </div>
            </div>

            {/* Most Active Area */}
            <div className="bg-[#FBF3E9] rounded-2xl p-6">
              <p className="text-lg text-gray-700 mb-4">Most Active Area</p>
              <div className="flex items-center gap-4">
                <div className="bg-orange-600 rounded-full p-3">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                <p className="text-xl font-bold text-gray-900">{rider.rideSummary.mostActiveArea}</p>
              </div>
            </div>

            {/* Ride Distance */}
            <div className="bg-[#EDEFFA] rounded-2xl p-3">
              <p className="text-lg text-gray-700 mb-4">Ride Distance</p>
              <div className="flex items-center gap-4">
                <div className="bg-indigo-600 rounded-full p-3">
                  <Route className="h-6 w-6 text-white" />
                </div>
                <p className="text-xl font-bold text-gray-900">{rider.rideSummary.rideDistance}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {/* Tabs Header */}
          <div className="bg-[#3B7FA5] px-6 py-4 flex gap-8 overflow-x-auto">
            <button
              onClick={() => setActiveTab("trips")}
              className={`text-sm font-medium whitespace-nowrap pb-1 transition-colors ${
                activeTab === "trips" ? "text-white border-b-2 border-white" : "text-[#2B323D] hover:text-white"
              }`}
            >
              Trips
            </button>
            <button
              onClick={() => setActiveTab("support")}
              className={`text-sm font-medium whitespace-nowrap pb-1 transition-colors ${
                activeTab === "support" ? "text-white border-b-2 border-white" : "text-[#2B323D] hover:text-white"
              }`}
            >
              Support ticket raised
            </button>
            <button
              onClick={() => setActiveTab("complaints")}
              className={`text-sm font-medium whitespace-nowrap pb-1 transition-colors ${
                activeTab === "complaints" ? "text-white border-b-2 border-white" : "text-[#2B323D] hover:text-white"
              }`}
            >
              Drivers Complaints
            </button>
            <button
              onClick={() => setActiveTab("history")}
              className={`text-sm font-medium whitespace-nowrap pb-1 transition-colors ${
                activeTab === "history" ? "text-white border-b-2 border-white" : "text-[#2B323D] hover:text-white"
              }`}
            >
              Suspension/Ban history
            </button>
          </div>

         {/* Search and Sort Bar */}
          <div className="p-4 flex flex-col sm:flex-row gap-4 items-center justify-between border-b border-gray-200">
            <div className="relative flex-1 w-full sm:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder={
                  activeTab === "support" 
                    ? "Search tickets" 
                    : activeTab === "complaints"
                    ? "Search complaints, complainant e.t.c"
                    : activeTab === "history"
                    ? "Search suspension"
                    : "Search trip, rider, etc,..."
                }
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 rounded-lg text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
              <ChevronDown className="h-4 w-4" />
              <span className="font-medium">Sort By</span>
            </button>
          </div>

          {/* Tab Content */}
         {/* Tab Content */}
          <div className="p-4">
            {activeTab === "trips" && (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-400">
                      <th className="text-left py-3 px-3 text-sm font-semibold text-gray-900">Trip ID</th>
                      <th className="text-left py-3 px-3 text-sm font-semibold text-gray-900">Driver</th>
                      <th className="text-left py-3 px-3 text-sm font-semibold text-gray-900">Destination</th>
                      <th className="text-left py-3 px-3 text-sm font-semibold text-gray-900">Date</th>
                      <th className="text-left py-3 px-3 text-sm font-semibold text-gray-900">Price</th>
                      <th className="text-left py-3 pl-3 text-sm font-semibold text-gray-900">Rating</th>
                      <th className="text-left py-3 pl-3 text-sm font-semibold text-gray-900">Status</th>
                      <th className="py-3 px-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {sampleTrips.map((trip, index) => (
                      <tr key={index} className="border-b border-gray-400 last:border-b-0 hover:bg-gray-50">
                        <td className="py-3 px-3 text-sm text-gray-900">{trip.id}</td>
                        <td className="py-3 px-3 text-sm text-gray-900">{trip.driver}</td>
                        <td className="py-3 px-3 text-sm text-gray-900">{trip.destination}</td>
                        <td className="py-3 px-3 text-sm text-gray-900">{trip.date}</td>
                        <td className="py-3 px-3 text-sm text-gray-900">{trip.price}</td>
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-1">
                            <Star className="h-3.5 w-3.5 fill-orange-400 text-orange-400" />
                            <span className="text-sm text-gray-900">{trip.rating}</span>
                          </div>
                        </td>
                        <td className="py-3 px-3">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                              trip.status === "Open"
                                ? "bg-blue-100 text-blue-700"
                                : trip.status === "Completed"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-red-100 text-red-700"
                            }`}
                          >
                            {trip.status}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <Button
                            variant="outline"
                            className="border-2 border-gray-400 text-gray-900 hover:bg-gray-50 rounded-lg px-4 py-1.5 text-xs font-medium bg-transparent"
                            onClick={() => onViewProfile?.(rider.id)}
                          >
                            View Details
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === "support" && (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-400">
                      <th className="text-left py-3 px-3 text-sm font-semibold text-gray-900">Ticket ID</th>
                      <th className="text-left py-3 px-3 text-sm font-semibold text-gray-900">Subject</th>
                      <th className="text-left py-3 px-3 text-sm font-semibold text-gray-900">Date</th>
                      <th className="text-left py-3 pl-3 text-sm font-semibold text-gray-900">Status</th>
                      <th className="py-3 px-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {sampleSupportTickets.map((ticket, index) => (
                      <tr key={index} className="border-b border-gray-400 last:border-b-0 hover:bg-gray-50">
                        <td className="py-3 px-3 text-sm text-gray-900">{ticket.id}</td>
                        <td className="py-3 px-3 text-sm text-gray-900">{ticket.subject}</td>
                        <td className="py-3 px-3 text-sm text-gray-900">{ticket.date}</td>
                        <td className="py-3 px-3">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                              ticket.status === "Open"
                                ? "bg-blue-100 text-blue-700"
                                : ticket.status === "Closed"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-red-100 text-red-700"
                            }`}
                          >
                            {ticket.status}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <Button
                            variant="outline"
                            className="border-2 border-gray-400 text-gray-900 hover:bg-gray-50 rounded-lg px-4 py-1.5 text-xs font-medium bg-transparent"
                            onClick={() => onViewProfile?.(rider.id)}
                          >
                            View Details
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === "complaints" && (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-400">
                      <th className="text-left py-3 px-3 text-sm font-semibold text-gray-900">Ticket ID</th>
                      <th className="text-left py-3 px-3 text-sm font-semibold text-gray-900">Complaint</th>
                      <th className="text-left py-3 px-3 text-sm font-semibold text-gray-900">Subject</th>
                      <th className="text-left py-3 px-3 text-sm font-semibold text-gray-900">Date</th>
                      <th className="text-left py-3 pl-3 text-sm font-semibold text-gray-900">Status</th>
                      <th className="py-3 px-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {sampleDriverComplaints.map((complaint, index) => (
                      <tr key={index} className="border-b border-gray-400 last:border-b-0 hover:bg-gray-50">
                        <td className="py-3 px-3 text-sm text-gray-900">{complaint.id}</td>
                        <td className="py-3 px-3 text-sm text-gray-900">{complaint.complaint}</td>
                        <td className="py-3 px-3 text-sm text-gray-900">{complaint.subject}</td>
                        <td className="py-3 px-3 text-sm text-gray-900">{complaint.date}</td>
                        <td className="py-3 px-3">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                              complaint.status === "Open"
                                ? "bg-blue-100 text-blue-700"
                                : complaint.status === "Completed"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {complaint.status}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <Button
                            variant="outline"
                            className="border-2 border-gray-400 text-gray-900 hover:bg-gray-50 rounded-lg px-4 py-1.5 text-xs font-medium bg-transparent"
                            onClick={() => onViewProfile?.(rider.id)}
                          >
                            View Details
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === "history" && (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-400">
                      <th className="text-left py-3 px-3 text-sm font-semibold text-gray-900">Ticket ID</th>
                      <th className="text-left py-3 px-3 text-sm font-semibold text-gray-900">Reason</th>
                      <th className="text-left py-3 px-3 text-sm font-semibold text-gray-900">Date</th>
                      <th className="text-left py-3 px-3 text-sm font-semibold text-gray-900">Duration</th>
                      <th className="text-left py-3 pl-3 text-sm font-semibold text-gray-900">Status</th>
                      <th className="py-3 px-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {sampleSuspensionHistory.map((history, index) => (
                      <tr key={index} className="border-b border-gray-400 last:border-b-0 hover:bg-gray-50">
                        <td className="py-3 px-3 text-sm text-gray-900">{history.id}</td>
                        <td className="py-3 px-3 text-sm text-gray-900">{history.reason}</td>
                        <td className="py-3 px-3 text-sm text-gray-900">{history.date}</td>
                        <td className="py-3 px-3 text-sm text-gray-900">{history.duration}</td>
                        <td className="py-3 px-3">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                              history.status === "Open"
                                ? "bg-blue-100 text-blue-700"
                                : history.status === "Completed"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {history.status}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <Button
                            variant="outline"
                            className="border-2 border-gray-400 text-gray-900 hover:bg-gray-50 rounded-lg px-4 py-1.5 text-xs font-medium bg-transparent"
                            onClick={() => onViewProfile?.(rider.id)}
                          >
                            View Details
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}