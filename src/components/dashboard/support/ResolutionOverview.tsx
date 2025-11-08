"use client"

import { FileText, AlertCircle, Clock, FolderOpen, CheckCircle } from "lucide-react"

interface StatusDistribution {
  label: string
  percentage: number
  icon: React.ReactNode
}

export default function ResolutionOverview() {
  const openTicketDistribution: StatusDistribution[] = [
    {
      label: "Resolved",
      percentage: 60,
      icon: <CheckCircle className="w-5 h-5 text-[#1976D2]" />
    },
    {
      label: "Pending",
      percentage: 45,
      icon: <Clock className="w-5 h-5 text-[#1976D2]" />
    },
    {
      label: "Opened",
      percentage: 50,
      icon: <FolderOpen className="w-5 h-5 text-[#1976D2]" />
    }
  ]

  const reportedIncidentDistribution: StatusDistribution[] = [
    {
      label: "Resolved",
      percentage: 60,
      icon: <CheckCircle className="w-5 h-5 text-[#1976D2]" />
    },
    {
      label: "Pending",
      percentage: 45,
      icon: <Clock className="w-5 h-5 text-[#1976D2]" />
    },
    {
      label: "Opened",
      percentage: 50,
      icon: <FolderOpen className="w-5 h-5 text-[#1976D2]" />
    }
  ]

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <h2 className="text-2xl font-semibold text-gray-900">Resolution Status Overview</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Total Open Tickets */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-600 text-base font-medium mb-2">Total Open Tickets</p>
              <p className="text-5xl font-bold text-gray-900">200</p>
            </div>
            <div className="bg-[#2E7D32] rounded-full p-4">
              <FileText className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        {/* Total Reported Incident */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-600 text-base font-medium mb-2">Total Reported Incident</p>
              <p className="text-5xl font-bold text-gray-900">50</p>
            </div>
            <div className="bg-[#D32F2F] rounded-full p-4">
              <AlertCircle className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Distribution Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Open Ticket Status Distribution */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Open Ticket Status Distribution</h3>
          
          <div className="space-y-6">
            {openTicketDistribution.map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {item.icon}
                    <span className="text-gray-700 font-medium">{item.label}</span>
                  </div>
                  <span className="text-gray-900 font-semibold">{item.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-[#1976D2] h-2 rounded-full transition-all duration-300"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reported Incident Status Distribution */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Reported Incident Status Distribution</h3>
          
          <div className="space-y-6">
            {reportedIncidentDistribution.map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {item.icon}
                    <span className="text-gray-700 font-medium">{item.label}</span>
                  </div>
                  <span className="text-gray-900 font-semibold">{item.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-[#1976D2] h-2 rounded-full transition-all duration-300"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}