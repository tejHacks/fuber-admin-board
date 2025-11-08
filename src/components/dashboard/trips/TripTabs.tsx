"use client"

import { Button } from "@/components/ui/button"
import { ListFilter } from "lucide-react"
import type { TripStatus } from "@/lib/trips-data"

interface TripTabsProps {
  activeTab: TripStatus
  onTabChange: (tab: TripStatus) => void
}

export function TripTabs({ activeTab, onTabChange }: TripTabsProps) {
  const tabs: { label: string; value: TripStatus }[] = [
    { label: "Ongoing", value: "ongoing" },
    { label: "Scheduled", value: "scheduled" },
    { label: "Past", value: "past" },
    { label: "Cancelled", value: "cancelled" },
  ]

  return (
    <div className="flex items-center justify-between bg-[#FFFFFF] p-4 border-b border-border w-3xl">
      {/* Tabs */}
      <div className="flex gap-8">
        {tabs.map((tab) => (
          <Button
            key={tab.value}
            variant="ghost"
            onClick={() => onTabChange(tab.value)}
            className={`rounded-none border-b-2 px-0 py-2 font-medium transition-colors hover:bg-transparent ${
              activeTab === tab.value
                ? "border-b-foreground text-foreground"
                : "border-b-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
          </Button>
        ))}
      </div>

      <div className="ml-auto">
        <Button
          variant="ghost"
          size="icon"
          className="h-10 w-10 rounded-full bg-[#D1E3EB] hover:bg-[#D1E3EB]/80"
        >
          <ListFilter size={20} className="text-foreground" />
        </Button>
      </div>
    </div>
  )
}
