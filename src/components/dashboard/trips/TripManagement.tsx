"use client"

import type React from "react"

import { useState, useMemo } from "react"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { TripTable } from "@/components/dashboard/trips/TripTable"
import { TripTabs } from "@/components/dashboard/trips/TripTabs"
import { TripPagination } from "@/components/dashboard/trips/TripPagination"
import { DUMMY_TRIPS, type TripStatus } from "@/lib/trips-data"

export function TripManagement() {
  const [activeTab, setActiveTab] = useState<TripStatus>("ongoing")
  const [searchQuery, setSearchQuery] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const filteredTrips = useMemo(() => {
    return DUMMY_TRIPS.filter((trip) => {
      const matchesStatus = trip.status === activeTab
      const matchesSearch =
        searchQuery === "" ||
        trip.rider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        trip.driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        trip.tripId.includes(searchQuery) ||
        trip.category.toLowerCase().includes(searchQuery.toLowerCase())

      return matchesStatus && matchesSearch
    })
  }, [activeTab, searchQuery])

  const paginatedTrips = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    return filteredTrips.slice(startIndex, startIndex + itemsPerPage)
  }, [filteredTrips, currentPage])

  const totalPages = Math.ceil(filteredTrips.length / itemsPerPage)

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
    setCurrentPage(1)
  }

  const handleTabChange = (tab: TripStatus) => {
    setActiveTab(tab)
    setCurrentPage(1)
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold text-foreground">Trip List</h1>
        <div className="relative flex-1 md:flex-none md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input
            placeholder="Search Rider's name, ID, Category, e.t.c..."
            value={searchQuery}
            onChange={handleSearch}
            className="pl-10"
          />
        </div>
      </div>

      {/* Tabs */}
      <TripTabs activeTab={activeTab} onTabChange={handleTabChange} />

      {/* Table */}
      <div className="rounded-lg border border-border bg-card">
        <TripTable trips={paginatedTrips} activeTab={activeTab} />
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <TripPagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
      )}
    </div>
  )
}