// src/lib/finance-stats-data.ts

import { FinanceStat, FilterOption } from "@/types/payment-and-finance-types";

// Sample data for finance statistics

export const FINANCE_STATS_DATA: FinanceStat[] = [
  {
    id: "total-revenue",
    title: "Total Revenue",
    value: "64k",
    unit: "Rides",
    icon: "car",
    iconColor: "blue",
    showViewList: false,
  },
  {
    id: "driver-payouts",
    title: "Driver Payouts",
    value: "45k",
    unit: "Rides",
    icon: "car",
    iconColor: "green",
    showViewList: true,
  },
  {
    id: "outstanding-balances",
    title: "Outstanding Balances",
    value: "12k",
    unit: "Rides",
    icon: "ban",
    iconColor: "red",
    showViewList: false,
  },
  {
    id: "pending-disbursement",
    title: "Pending Disbursement",
    value: "64k",
    unit: "Rides",
    icon: "car",
    iconColor: "blue",
    showViewList: false,
  },
  {
    id: "refunds-processed",
    title: "Refunds Processed",
    value: "45k",
    unit: "Rides",
    icon: "car",
    iconColor: "green",
    showViewList: true,
    // isHighlighted: true,
  },
  {
    id: "commission-earned",
    title: "Commission Earned",
    value: "12k",
    unit: "Rides",
    icon: "ban",
    iconColor: "red",
    showViewList: false,
  },
]

// Designation/Role options for the dropdown filter
export const DESIGNATION_OPTIONS: FilterOption[] = [
  { value: "driver", label: "Driver" },
  { value: "rider", label: "Rider" },
  { value: "admin", label: "Admin" },
  { value: "support", label: "Support Staff" },
  { value: "finance", label: "Finance Team" },
]

// Keeping this function i will be using later for API integration
export const fetchFinanceStats = async (): Promise<FinanceStat[]> => {
  // TODO: Replace with actual API call
  // const response = await fetch('/api/finance/stats')
  // return response.json()
  
  return new Promise((resolve) => {
    setTimeout(() => resolve(FINANCE_STATS_DATA), 500)
  })
}