"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

export interface SupportTicket {
    id: string
    userType: "Rider" | "Driver"
    submittedBy: string
    subject: string
    submittedOn: string
    status: "Resolved" | "Open" | "Pending"
}

interface SupportTicketTableProps {
    tickets: SupportTicket[]
    onViewTicket?: (ticketId: string) => void
    itemsPerPage?: number
}

export default function SupportTicketTable({
    tickets,
    onViewTicket,
    itemsPerPage = 10,
}: SupportTicketTableProps) {
    const [currentPage, setCurrentPage] = useState(1)

    const totalPages = Math.ceil(tickets.length / itemsPerPage)
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    const currentTickets = tickets.slice(startIndex, endIndex)

    const getStatusStyles = (status: SupportTicket["status"]) => {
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

    const getUserTypeStyles = (userType: SupportTicket["userType"]) => {
        return userType === "Driver"
            ? "bg-[#E3F2FD] text-[#1976D2]"
            : "text-gray-700"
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
                                Ticket ID
                            </th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                                User Type
                            </th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                                Submitted By
                            </th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                                Subject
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
                        {currentTickets.map((ticket) => (
                            <tr
                                key={ticket.id}
                                className="hover:bg-gray-50 transition-colors"
                            >
                                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                    {ticket.id}
                                </td>
                                <td className="px-6 py-4">
                                    <span
                                        className={`inline-block px-3 py-1 rounded-md text-sm font-medium ${getUserTypeStyles(ticket.userType)}`}
                                    >
                                        {ticket.userType}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-700">
                                    {ticket.submittedBy}
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-700">
                                    {ticket.subject}
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">
                                    {ticket.submittedOn}
                                </td>
                                <td className="px-6 py-4">
                                    <span
                                        className={`inline-block px-4 py-1.5 rounded-full text-sm font-medium ${getStatusStyles(ticket.status)}`}
                                    >
                                        {ticket.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <button
                                        onClick={() => onViewTicket?.(ticket.id)}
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