// src/app/(dashboard)/finance/page.tsx

"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import DashboardHeader from "@/components/header/DashBoardHeader"
import FinanceStatsGrid from "@/components/dashboard/finance/FinancePaymentStatCards"
import TransactionHistoryFilter from "@/components/dashboard/finance/FinanceTransactionHistoryFilter"
import TransactionHistoryTable from "@/components/dashboard/finance/FinanceTransactionHistoryTable"
import { FINANCE_STATS_DATA, DESIGNATION_OPTIONS } from "@/lib/payment-and-finance-stats-data"
import { DUMMY_TRANSACTIONS, paginateTransactions, getTotalPages } from "@/lib/finance-transaction-histroy-data"
import { FinanceStat, Transaction } from "@/types/payment-and-finance-types"

export default function FinancePage() {
  const router = useRouter()
  const [stats] = useState<FinanceStat[]>(FINANCE_STATS_DATA)
  const [allTransactions] = useState<Transaction[]>(DUMMY_TRANSACTIONS)
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>(DUMMY_TRANSACTIONS)
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDesignation, setSelectedDesignation] = useState("")
  
  const perPage = 10
  const totalPages = getTotalPages(filteredTransactions.length, perPage)
  const displayedTransactions = paginateTransactions(filteredTransactions, currentPage, perPage)

  // Handler for View List button
  const handleViewList = (statId: string) => {
    console.log("View list clicked for:", statId)
    
    if (statId === "driver-payouts") {
      router.push("/dashboard/finance/driver-payouts")
    } else if (statId === "refunds-processed") {
      router.push("/dashboard/finance/refunds")
    }
  }

  // Handler for search
  const handleSearch = (value: string) => {
    setSearchTerm(value)
    setCurrentPage(1) // Reset to first page
    filterTransactions(value, selectedDesignation)
  }

  // Handler for designation filter
  const handleDesignationChange = (value: string) => {
    setSelectedDesignation(value)
    setCurrentPage(1) // Reset to first page
    filterTransactions(searchTerm, value)
  }

  // Filter transactions based on search and designation
  const filterTransactions = (search: string, designation: string) => {
    let filtered = allTransactions

    // Filter by search term (name)
    if (search.trim()) {
      filtered = filtered.filter((transaction) =>
        transaction.name.toLowerCase().includes(search.toLowerCase())
      )
    }

    // Filter by designation (rider/driver)
    if (designation) {
      filtered = filtered.filter((transaction) => transaction.userType === designation)
    }

    setFilteredTransactions(filtered)
  }

  // Handler for pagination
  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  // Handler for view transaction details
  const handleViewDetails = (transactionId: string) => {
    console.log("View details for transaction:", transactionId)
    router.push(`/dashboard/finance/transactions/${transactionId}`)
  }

  // Add handlers to stats
  const statsWithHandlers = stats.map((stat) =>
    stat.showViewList
      ? { ...stat, onViewList: () => handleViewList(stat.id) }
      : stat
  )

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Finance & Payment"
        tagline="Track revenue, payouts, and financial transactions"
        showSearch={true}
        searchPlaceholder="This week"
        onSearch={handleSearch}
      />

      {/* Finance Stats Grid */}
      <FinanceStatsGrid stats={statsWithHandlers} />

      {/* Transaction History Filter */}
      <TransactionHistoryFilter
        title="Transaction History"
        searchPlaceholder="Search Staff's Name"
        selectPlaceholder="Select Designation"
        designationOptions={DESIGNATION_OPTIONS}
        onSearchChange={handleSearch}
        onDesignationChange={handleDesignationChange}
      />

      {/* Transaction History Table */}
      <TransactionHistoryTable
        transactions={displayedTransactions}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        onViewDetails={handleViewDetails}
      />
    </div>
  )
}