"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { 
  FileText, 
  AlertCircle, 
  Clock, 
  ClipboardCheck,
  ListFilter
} from "lucide-react"
import SupportTicketTable from "@/components/tables/SupportTicketTable"
import IncidentTable from "@/components/tables/SupportIncidentTable"
import ResolutionOverview from "@/components/dashboard/support/ResolutionOverview"
import { DUMMY_SUPPORT_TICKETS } from "@/lib/support-tickets-data"
import { DUMMY_INCIDENTS_DATA } from "@/lib/support-incidents-data"

type ViewMode = "open" | "reported" | "response" | "resolution"
type FilterMode = "all" | "open" | "responded" | "pending"

interface SupportCenterProps {
  className?: string
}

export default function SupportCenter({ className = "" }: SupportCenterProps) {
  const router = useRouter()
  const [activeView, setActiveView] = useState<ViewMode>("open")
  const [activeFilter, setActiveFilter] = useState<FilterMode>("all")

  const viewTabs = [
    { 
      id: "open" as ViewMode, 
      label: "Open Tickets", 
      icon: FileText 
    },
    { 
      id: "reported" as ViewMode, 
      label: "Reported Incidents", 
      icon: AlertCircle 
    },
    { 
      id: "response" as ViewMode, 
      label: "Response Tracker", 
      icon: Clock 
    },
    { 
      id: "resolution" as ViewMode, 
      label: "Resolution Overview", 
      icon: ClipboardCheck 
    },
  ]

  // Dynamic filter tabs based on active view
  const getFilterTabs = () => {
    if (activeView === "reported") {
      return [
        { id: "all" as FilterMode, label: "All Incident" },
        { id: "open" as FilterMode, label: "Open Incidents" },
        { id: "responded" as FilterMode, label: "Responded Incidents" },
        { id: "pending" as FilterMode, label: "Reported Incidents" },
      ]
    }
    // Default for "open" and "response" tabs
    return [
      { id: "all" as FilterMode, label: "All Ticket" },
      { id: "open" as FilterMode, label: "Open Tickets" },
      { id: "responded" as FilterMode, label: "Responded Tickets" },
      { id: "pending" as FilterMode, label: "Pending Tickets" },
    ]
  }

  const filterTabs = getFilterTabs()

  // Filter tickets based on active filter - ONLY when status matches exactly
  const filteredTickets = DUMMY_SUPPORT_TICKETS.filter((ticket) => {
    if (activeFilter === "all") return true
    if (activeFilter === "open") return ticket.status === "Open"
    if (activeFilter === "responded") return ticket.status === "Resolved"
    if (activeFilter === "pending") return ticket.status === "Pending"
    return false
  })

  // Filter incidents based on active filter - ONLY when status matches exactly
  const filteredIncidents = DUMMY_INCIDENTS_DATA.filter((incident) => {
    if (activeFilter === "all") return true
    if (activeFilter === "open") return incident.status === "Open"
    if (activeFilter === "responded") return incident.status === "Resolved"
    if (activeFilter === "pending") return incident.status === "Pending"
    return false
  })

  const handleViewTicket = (ticketId: string) => {
    const ticket = DUMMY_SUPPORT_TICKETS.find((t) => t.id === ticketId)
    if (!ticket) return

    const cleanId = ticketId.replace("#", "")
    
    // Route based on ticket status
    if (ticket.status === "Open") {
      router.push(`/support/tickets/open/${cleanId}`)
    } else if (ticket.status === "Pending") {
      router.push(`/support/tickets/pending/${cleanId}`)
    } else {
      router.push(`/support/tickets/view/${cleanId}`)
    }
  }

  const handleViewIncident = (incidentId: string) => {
    const incident = DUMMY_INCIDENTS_DATA.find((i) => i.id === incidentId)
    if (!incident) return

    const cleanId = incidentId.replace("#", "")
    
    // Route based on incident status
    if (incident.status === "Open") {
      router.push(`/support/incidents/open/${cleanId}`)
    } else if (incident.status === "Pending") {
      router.push(`/support/incidents/pending/${cleanId}`)
    } else {
      router.push(`/support/incidents/view/${cleanId}`)
    }
  }

  // Reset filter when changing main tabs
  const handleViewChange = (viewId: ViewMode) => {
    setActiveView(viewId)
    setActiveFilter("all")
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* View Mode Tabs */}
      <div className="flex flex-wrap items-center gap-3 bg-[#FFFFFF] p-4 rounded-lg">
        {viewTabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeView === tab.id
          
          return (
            <button
              key={tab.id}
              onClick={() => handleViewChange(tab.id)}
              className={`
                flex items-center gap-2 px-5 py-3 rounded-lg font-medium text-sm
                transition-all duration-200
                ${
                  isActive
                    ? "bg-[#11294C] text-white shadow-md"
                    : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
                }
              `}
            >
              <Icon className="h-5 w-5" />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* Conditional Content Based on Active View */}
      {activeView === "resolution" ? (
        // Show Resolution Overview
        <ResolutionOverview />
      ) : (
        // Show Table with Filters
        <>
          {/* Filter Tabs */}
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-6 overflow-x-auto pb-2">
              {filterTabs.map((tab) => {
                const isActive = activeFilter === tab.id
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`
                      text-base font-medium whitespace-nowrap pb-2 border-b-2 transition-colors
                      ${
                        isActive
                          ? "text-gray-900 border-gray-900"
                          : "text-gray-500 border-transparent hover:text-gray-700"
                      }
                    `}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>

            {/* Filter Button */}
            <button className="flex items-center justify-center h-10 w-10 rounded-full bg-[#D1E3EB] hover:bg-[#D1E3EB]/80 transition-colors flex-shrink-0">
              <ListFilter className="h-5 w-5 text-gray-700" />
            </button>
          </div>

          {/* Dynamic Table Based on Active View */}
          {activeView === "reported" ? (
            <IncidentTable 
              incidents={filteredIncidents}
              onViewIncident={handleViewIncident}
            />
          ) : (
            <SupportTicketTable 
              tickets={filteredTickets}
              onViewTicket={handleViewTicket}
            />
          )}
        </>
      )}
    </div>
  )
}