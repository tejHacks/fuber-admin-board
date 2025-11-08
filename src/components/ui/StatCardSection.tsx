"use client";

import React from "react";
import StatCard from "@/components/cards/StatCard";
import { Car, CheckCircle, Ban, TruckElectric } from "lucide-react";

export default function StatCardSection(){
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <StatCard
        title="Total Rides"
        value="64k"
        subtitle="Rides"
        accent="bg-[#0B2347]"
        icon={<Car className="w-5 h-5" />}
      />
      <StatCard
        title="Completed Rides"
        value="45k"
        subtitle="Rides"
        accent="bg-green-600"
        icon={<CheckCircle className="w-5 h-5" />}
      />
      <StatCard
        title="Cancelled Rides"
        value="12k"
        subtitle="Rides"
        accent="bg-red-500"
        icon={<Ban className="w-5 h-5" />}
      />
      <StatCard
        title="Ongoing Rides"
        value="4k"
        subtitle="Rides"
        accent="bg-teal-500"
        icon={<TruckElectric className="w-5 h-5" />}
        actionLabel="View Ride"
        actionBg="bg-[#0B2347]"
      />
    </div>
  );
};

