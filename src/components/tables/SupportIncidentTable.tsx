"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

export interface Incident {
  id: string
  type: string
  reportedBy: string
  reportedByType: "Rider" | "Driver"
  accusedParty: string
  accusedPartyType: "Rider" | "Driver"
  submittedOn: string
  status: "Resolved" | "Open" | "Pending"
}

interface IncidentTableProps {
  incidents: Incident[]
  onViewIncident?: (incidentId: string) => void
  itemsPerPage?: number
}

export default function IncidentTable({
  incidents,
  onViewIncident,
  itemsPerPage = 10,
}: IncidentTableProps) {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.ceil(incidents.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentIncidents = incidents.slice(startIndex, endIndex)

  const getStatusStyles = (status: Incident["status"]) => {
    switch (status) {
      case "Resolved":
        return "bg-[#E8F5E9] text-[#2E7D32]"
      case "Open":
        return "bg-[#1F7AAB4D] text-[#11294C]"
      case "Pending":
        return "bg-[#E0E0E0] text-[#616161]"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
    }
  }

  const renderPageNumbers = () => {
    const pages = []

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, "...", totalPages)
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages)
      } else {
        pages.push(1, "...", currentPage, "...", totalPages)
      }
    }

    return pages
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                Incident ID
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                Type
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                Reported By
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                Accused Party
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                Submitted On
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                Status
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {currentIncidents.map((incident) => (
              <tr
                key={incident.id}
                className="hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  {incident.id}
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">
                  {incident.type}
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">
                  {incident.reportedBy}
                  <br />
                  <span className="text-xs text-gray-500">({incident.reportedByType})</span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">
                  {incident.accusedParty}
                  <br />
                  <span className="text-xs text-gray-500">({incident.accusedPartyType})</span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {incident.submittedOn}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-block px-4 py-1.5 rounded-full text-sm font-medium ${getStatusStyles(incident.status)}`}
                  >
                    {incident.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => onViewIncident?.(incident.id)}
                    className="px-6 py-2 border-2 border-gray-300 text-gray-900 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-gray-200">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Previous page"
          >
            <ChevronLeft className="h-5 w-5 text-gray-600" />
          </button>

          <div className="flex items-center gap-2">
            {renderPageNumbers().map((page, index) => (
              <button
                key={index}
                onClick={() => typeof page === "number" && handlePageChange(page)}
                disabled={page === "..."}
                className={`
                  min-w-[40px] h-10 px-3 rounded-lg text-sm font-medium transition-colors
                  ${page === currentPage
                    ? "bg-gray-900 text-white"
                    : page === "..."
                    ? "cursor-default text-gray-500"
                    : "hover:bg-gray-100 text-gray-700"
                  }
                `}
              >
                {page}
              </button>
            ))}
          </div>

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Next page"
          >
            <ChevronRight className="h-5 w-5 text-gray-600" />
          </button>
        </div>
      )}
    </div>
  )
}