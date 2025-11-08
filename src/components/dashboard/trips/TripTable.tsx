import { TripRow } from "@/components/dashboard/trips/TripRow"
import type { Trip } from "@/types/trip-types"

interface TripTableProps {
  trips: Trip[]
  activeTab: string
}

export function TripTable({ trips, activeTab }: TripTableProps) {
  const showDateColumn = activeTab === "scheduled" || activeTab === "past" || activeTab === "cancelled"

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full" key={activeTab}>
        <thead>
          <tr className="border-b border-border bg-muted/50">
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Trip Id</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Rider</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Driver</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Category</th>
            {showDateColumn && <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Date / Time</th>}
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Price</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground"></th>
          </tr>
        </thead>
        <tbody>
          {trips.map((trip) => (
            <TripRow key={trip.id} trip={trip} showDateColumn={showDateColumn} />
          ))}
        </tbody>
      </table>
    </div>
  )
}