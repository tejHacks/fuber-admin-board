import DashboardHeader from "@/components/header/DashBoardHeader";
import DriversDashboard from "@/components/dashboard/drivers/DriversDashboard";
export default function AdminDriversPage() {
  return (
    <div className="space-y-4">
      <DashboardHeader title="Drivers"  actionLabel="All Requests" />
      <DriversDashboard />
    </div>
  );

}
