"use client";

import DashboardHeader from "@/components/header/DashBoardHeader";
import SettingsDashboard from "@/components/dashboard/settings/SettingsDashboard";
import { useState } from "react";
// import AddNewPrice from '@/components/dashboard/settings/AddNewPrice';


export default function AdminSettingsPage() {
  const [] = useState(false);
  return (
    <div className="space-y-4 font-satoshi">
      <DashboardHeader  
        title="Settings" 
        titleFont="font-lora"
        tagline="Manage pricing, cities, vehicles, and driver operations" 
        actionLabel="View Profile Settings"
        // actionIcon={<Settings className="w-4 h-4" />}
        buttonVariant="primary"
        onAction={() => console.log('Settings button clicked')}
      /> 
      <SettingsDashboard />
 



    </div>
  );
}