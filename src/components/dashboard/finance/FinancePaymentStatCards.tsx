"use client"

import { Car, Ban } from "lucide-react"

export interface FinanceStat {
  id: string
  title: string
  value: string
  unit: string
  icon: "car" | "ban"
  iconColor: "blue" | "green" | "red"
  showViewList?: boolean
  onViewList?: () => void
  isHighlighted?: boolean
}

interface FinanceStatsGridProps {
  stats: FinanceStat[]
}

export default function FinanceStatsGrid({ stats }: FinanceStatsGridProps) {
  const getIconComponent = (iconType: string) => {
    switch (iconType) {
      case "car":
        return Car
      case "ban":
        return Ban
      default:
        return Car
    }
  }

  const getIconColorClasses = (color: string) => {
    switch (color) {
      case "blue":
        return "bg-[#1e3a5f] text-white"
      case "green":
        return "bg-[#059669] text-white"
      case "red":
        return "bg-[#dc2626] text-white"
      default:
        return "bg-gray-600 text-white"
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {stats.map((stat) => {
        const Icon = getIconComponent(stat.icon)
        const iconColorClass = getIconColorClasses(stat.iconColor)

        return (
          <div
            key={stat.id}
            className={`bg-white rounded-xl p-5 border-2 transition-all ${
              stat.isHighlighted
                ? "border-[#3b82f6] shadow-lg"
                : "border-gray-200 shadow-sm"
            }`}
          >
            {/* Header with title and icon */}
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-base font-medium text-gray-900">
                {stat.title}
              </h3>
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${iconColorClass}`}
              >
                <Icon className="w-5 h-5" />
              </div>
            </div>

            {/* Value section */}
            <div className="flex items-end justify-between">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold text-gray-900">
                  {stat.value}
                </span>
                <span className="text-lg text-gray-600 mb-0.5">{stat.unit}</span>
              </div>

              {/* View List button */}
              {stat.showViewList && (
                <button
                  onClick={stat.onViewList}
                  className="text-gray-900 font-medium hover:text-gray-700 transition-colors text-sm"
                >
                  View List
                </button>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}