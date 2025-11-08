import SupportCenter from "@/components/dashboard/support/SupportCenter";
import DashboardHeader from "@/components/header/DashBoardHeader";


export default function AdminSettingsPage() {
  return (
    <div className="space-y-4">
      <DashboardHeader title="Support Center" tagline="Manage support tickets and incident reports fro both drivers and riders"/>
      <SupportCenter/>
    </div>
  );
}
