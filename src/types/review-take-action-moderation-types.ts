// src/types/moderation.ts

export interface Driver {
  id: string
  name: string
  reportCount: number
  email?: string
  phone?: string
  status?: "active" | "warned" | "suspended" | "banned"
}

export interface RecentAction {
  id: string
  driverId: string
  driverName: string
  action: "Warning issued" | "Suspended (7 days)" | "Suspended (30 days)" | "Banned"
  reason: string
  actionBy: string
  timestamp: Date
  timeAgo: string
}

export interface ModerationAction {
  type: "warn" | "suspend" | "ban"
  driverId: string
  reason: string
  duration?: number // For suspensions, in days
}

export type ActionType = "warn" | "suspend" | "ban"

// Props for TakeAction component
export interface TakeActionProps {
  driver: Driver
  recentActions?: RecentAction[]
  onWarnDriver?: (driverId: string, reason: string) => void
  onSuspendDriver?: (driverId: string, reason: string) => void
  onBanDriver?: (driverId: string, reason: string) => void
}