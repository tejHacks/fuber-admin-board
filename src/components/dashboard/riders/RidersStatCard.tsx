"use client";

import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/Card";

interface RidersStatCardProps {
  title: string;
  value: string;
  icon?: ReactNode;
}

export default function RidersStatCard({ title, value, icon }: RidersStatCardProps) {
  return (
    <Card className="w-full max-w-[240px] rounded-lg shadow-sm border border-gray-100">
      <CardContent className="flex items-center justify-between p-3">
        {/* Left Section */}
        <div className="flex flex-col">
          <p className="text-gray-500 text-[11px] leading-none mb-1">{title}</p>
          <div className="flex items-baseline gap-1">
            <h2 className="text-2xl font-semibold leading-tight">{value}</h2>
            <span className="text-[11px] text-gray-500 font-medium">Rides</span>
          </div>
        </div>

        {/* Right Section (Icon) */}
        {icon && (
          <div className="flex items-center justify-center shrink-0 text-gray-600 text-sm">
            {icon}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
