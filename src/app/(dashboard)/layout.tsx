"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import { usePathname } from "next/navigation";
import "@/app/globals.css";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Map URLs to dynamic header titles
  const titleMap: Record<string, string> = {
    "/dashboard": "Dashboard",
    "/dashboard/riders": "Riders",
    "/dashboard/drivers": "Drivers",
    "/dashboard/trip-management": "Trip Management",
    "/dashboard/finance-and-payment": "Finance & Payment",
    "/dashboard/support-center": "Support Center",
    "/dashboard/review-and-feedback": "Review & Feedback",
    "/dashboard/settings": "Settings",
    
  };

  const title = titleMap[pathname] || "Dashboard";

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Area */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Topbar />

        {/* Main content wrapper */}
        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Dynamic Page Header */}
          {/* Page content */}
          {children}
        </main>
      </div>
    </div>
  );
}