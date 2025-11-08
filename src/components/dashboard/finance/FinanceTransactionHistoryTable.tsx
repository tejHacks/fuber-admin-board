"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

export type TransactionStatus = "success" | "failed" | "pending"

export interface Transaction {
  id: string
  name: string
  avatarUrl: string
  userType: "rider" | "driver"
  amount: number
  date: string
  time: string
  status: TransactionStatus
}

interface TransactionHistoryTableProps {
  transactions: Transaction[]
  currentPage?: number
  totalPages?: number
  onPageChange?: (page: number) => void
  onViewDetails?: (transactionId: string) => void
}

export default function TransactionHistoryTable({
  transactions,
  currentPage = 1,
  totalPages = 5,
  onPageChange,
  onViewDetails,
}: TransactionHistoryTableProps) {
  const getStatusStyles = (status: TransactionStatus) => {
    switch (status) {
      case "success":
        return "bg-green-100 text-green-700"
      case "failed":
        return "bg-red-100 text-red-700"
      case "pending":
        return "bg-gray-200 text-gray-700"
      default:
        return "bg-gray-200 text-gray-700"
    }
  }

  const formatStatus = (status: TransactionStatus) => {
    return status.charAt(0).toUpperCase() + status.slice(1)
  }

  const handlePageClick = (page: number) => {
    if (onPageChange && page !== currentPage && page >= 1 && page <= totalPages) {
      onPageChange(page)
    }
  }

  const renderPagination = () => {
    const pages = []

    // Previous button
    pages.push(
      <button
        key="prev"
        onClick={() => handlePageClick(currentPage - 1)}
        disabled={currentPage === 1}
        className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronLeft className="w-5 h-5 text-gray-600" />
      </button>
    )

    // Page 1
    pages.push(
      <button
        key={1}
        onClick={() => handlePageClick(1)}
        className={`w-10 h-10 flex items-center justify-center rounded-lg border transition-colors ${
          currentPage === 1
            ? "bg-white border-gray-900 text-gray-900 font-semibold"
            : "border-gray-300 text-gray-600 hover:bg-gray-50"
        }`}
      >
        1
      </button>
    )

    // Page 2 or ellipsis
    if (totalPages > 1) {
      if (currentPage > 3) {
        pages.push(
          <span key="ellipsis1" className="w-10 h-10 flex items-center justify-center text-gray-600">
            ...
          </span>
        )
      } else {
        pages.push(
          <button
            key={2}
            onClick={() => handlePageClick(2)}
            className={`w-10 h-10 flex items-center justify-center rounded-lg border transition-colors ${
              currentPage === 2
                ? "bg-white border-gray-900 text-gray-900 font-semibold"
                : "border-gray-300 text-gray-600 hover:bg-gray-50"
            }`}
          >
            2
          </button>
        )
      }
    }

    // Ellipsis before last page
    if (totalPages > 3 && currentPage < totalPages - 1) {
      pages.push(
        <span key="ellipsis2" className="w-10 h-10 flex items-center justify-center text-gray-600">
          ...
        </span>
      )
    }

    // Last page
    if (totalPages > 2) {
      pages.push(
        <button
          key={totalPages}
          onClick={() => handlePageClick(totalPages)}
          className={`w-10 h-10 flex items-center justify-center rounded-lg border transition-colors ${
            currentPage === totalPages
              ? "bg-white border-gray-900 text-gray-900 font-semibold"
              : "border-gray-300 text-gray-600 hover:bg-gray-50"
          }`}
        >
          {totalPages}
        </button>
      )
    }

    // Next button
    pages.push(
      <button
        key="next"
        onClick={() => handlePageClick(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronRight className="w-5 h-5 text-gray-600" />
      </button>
    )

    return pages
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-6 py-4 text-left text-base font-semibold text-gray-900">
                Transaction Id
              </th>
              <th className="px-6 py-4 text-left text-base font-semibold text-gray-900">
                Rider/ Driver
              </th>
              <th className="px-6 py-4 text-left text-base font-semibold text-gray-900">
                Amount
              </th>
              <th className="px-6 py-4 text-left text-base font-semibold text-gray-900">
                Date / Time
              </th>
              <th className="px-6 py-4 text-left text-base font-semibold text-gray-900">
                Status
              </th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody>
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                  No transactions found
                </td>
              </tr>
            ) : (
             transactions.map((transaction, index) => (
                <tr
                  key={`${transaction.id}-${index}`} 
                  className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 text-gray-900">{transaction.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                        <Image
                          src={transaction.avatarUrl}
                          alt={transaction.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <span className="text-gray-900 font-medium">
                        {transaction.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-900">
                    {transaction.amount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-gray-900">
                    {transaction.date} | {transaction.time}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-4 py-1.5 rounded-full text-sm font-medium ${getStatusStyles(
                        transaction.status
                      )}`}
                    >
                      {formatStatus(transaction.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => onViewDetails?.(transaction.id)}
                      className="text-sm px-3 py-1 rounded-4xl border border-gray-700 text-gray-900 transition-colors"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {transactions.length > 0 && (
        <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-gray-200">
          {renderPagination()}
        </div>
      )}
    </div>
  )
}