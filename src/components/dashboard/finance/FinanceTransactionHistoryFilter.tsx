"use client"

import { ChevronDown } from "lucide-react"
import { useState } from "react"

export interface FilterOption {
  value: string
  label: string
}

interface TransactionHistoryFilterProps {
  title?: string
  searchPlaceholder?: string
  selectPlaceholder?: string
  designationOptions?: FilterOption[]
  onSearchChange?: (value: string) => void
  onDesignationChange?: (value: string) => void
}

export default function TransactionHistoryFilter({
  title = "Transaction History",
  searchPlaceholder = "Search Staff's Name",
  selectPlaceholder = "Select Designation",
  designationOptions = [],
  onSearchChange,
  onDesignationChange,
}: TransactionHistoryFilterProps) {
  const [searchValue, setSearchValue] = useState("")
  const [selectedDesignation, setSelectedDesignation] = useState("")

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchValue(value)
    if (onSearchChange) {
      onSearchChange(value)
    }
  }

  const handleDesignationChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value
    setSelectedDesignation(value)
    if (onDesignationChange) {
      onDesignationChange(value)
    }
  }

  return (
    <div className="space-y-4 my-6">
      {/* Title */}
      <h2 className="text-3xl font-bold text-gray-900">{title}</h2>

      {/* Filters Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Search Input */}
        <div className="relative">
          <input
            type="text"
            value={searchValue}
            onChange={handleSearchChange}
            placeholder={searchPlaceholder}
            className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-300 text-base text-gray-900 placeholder:text-gray-400 bg-white"
          />
        </div>

        {/* Dropdown Select */}
        <div className="relative">
          <select
            value={selectedDesignation}
            onChange={handleDesignationChange}
            className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-300 text-base text-gray-400 bg-white appearance-none cursor-pointer"
          >
            <option value="" disabled>
              {selectPlaceholder}
            </option>
            {designationOptions.map((option) => (
              <option key={option.value} value={option.value} className="text-gray-900">
                {option.label}
              </option>
            ))}
          </select>
          {/* Custom Dropdown Arrow */}
          <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-red-600 pointer-events-none" />
        </div>
      </div>
    </div>
  )
}