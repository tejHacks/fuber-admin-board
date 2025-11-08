"use client";

import { Ban } from "lucide-react";
import RidersStatCard from "@/components/dashboard/riders/RidersStatCard";
import RidersBookingCategoriesChart from "@/components/dashboard/riders/RidersBookingCategoriesChart";
import RidersHeatMapCard from "@/components/dashboard/riders/RidersHeatMapCard";

export default function RidersDashboard() {
  const categories = [
    { name: "Economy", value: 154.95, color: "#8B5CF6" },
    { name: "VIP", value: 139.51, color: "#FB7185" },
    { name: "Electric", value: 166.47, color: "#06B6D4" },
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-4 w-full overflow-hidden">
      {/* === Left Column (Stat Cards) === */}
      <div className="flex flex-col gap-6 flex-[0_0_260px] xl:flex-[0_0_280px]">
        <RidersStatCard title="Total Riders" value="64k" />
        <RidersStatCard
          title="Flagged Riders"
          value="12k"
          icon={
            <Ban className="w-12 h-12 text-red-100 bg-red-600 p-2 rounded-full" />
          }
        />
      </div>

      {/* === Middle (Booking Categories Donut Chart) === */}
      <div className="flex-grow basis-0 min-w-[380px] overflow-hidden">
        <RidersBookingCategoriesChart
          categories={categories}
          totalDrivers="64k"
        />
      </div>

      {/* === Right (Heat Map) === */}
      <div className="flex-[0_0_340px] xl:flex-[0_0_400px] overflow-hidden">
        <RidersHeatMapCard />
      </div>
    </div>
  );
}
