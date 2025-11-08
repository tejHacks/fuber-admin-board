import { Button } from "@/components/ui/button"
import type { Trip } from "@/types/trip-types"
import Image from "next/image"
import { useRouter } from "next/navigation"

interface TripRowProps {
  trip: Trip
  showDateColumn: boolean
}

export function TripRow({ trip, showDateColumn }: TripRowProps) {
  const router = useRouter()
  
  const displayDate =
    trip.status === "scheduled"
      ? trip.scheduledDate
      : trip.status === "past"
        ? trip.completedDate
        : trip.status === "cancelled"
          ? trip.cancelledDate
          : undefined

  const handleViewDetails = () => {
    router.push(`/trips/${trip.id}`)
  }

  return (
    <tr className="border-b border-border hover:bg-muted/50 transition-colors">
      <td className="px-6 py-4 text-sm text-foreground font-medium">{trip.tripId}</td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 rounded-full overflow-hidden bg-muted">
            <Image src={trip.rider.image || "/placeholder.svg"} alt={trip.rider.name} fill className="object-cover" />
          </div>
          <span className="text-sm text-foreground">{trip.rider.name}</span>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 rounded-full overflow-hidden bg-muted">
            <Image src={trip.driver.image || "/placeholder.svg"} alt={trip.driver.name} fill className="object-cover" />
          </div>
          <span className="text-sm text-foreground">{trip.driver.name}</span>
        </div>
      </td>
      <td className="px-6 py-4 text-sm text-foreground">{trip.category}</td>
      {showDateColumn && <td className="px-6 py-4 text-sm text-foreground">{displayDate || "—"}</td>}
      <td className="px-6 py-4 text-sm font-semibold text-foreground">{trip.price.toLocaleString()}</td>
      <td className="px-6 py-4">
        <Button
          variant="outline"
          size="sm"
          onClick={handleViewDetails}
          className="rounded-full border-foreground text-foreground hover:bg-muted bg-transparent"
        >
          View Details
        </Button>
      </td>
    </tr>
  )
}