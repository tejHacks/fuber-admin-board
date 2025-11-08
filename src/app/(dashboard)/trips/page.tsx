import { TripManagement } from "@/components/dashboard/trips/TripManagement";
import DashboardHeader from "@/components/header/DashBoardHeader";

export default function AdminTripsPage() {
  return (
    <div className="space-y-4">
     <DashboardHeader title="Trip Management" tagline="Even pearls need polish breaks"/>
     <TripManagement />
    </div>
  );
}

