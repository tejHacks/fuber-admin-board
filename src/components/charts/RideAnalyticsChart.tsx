"use client";

import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const sampleData = [
  { day: "Mon", value: 30 },
  { day: "Tue", value: 80 },
  { day: "Wed", value: 60 },
  { day: "Thu", value: 70 },
  { day: "Fri", value: 20 },
  { day: "Sat", value: 10 },
  { day: "Sun", value: 60 },
];

export default function RideAnalyticsChart({
  data = sampleData,
}: {
  data?: { day: string; value: number }[];
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm h-full">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-base font-semibold text-gray-800">Ride Analytics</h4>
        <div className="text-xs text-gray-600 bg-[#EAF2FF] px-3 py-1 rounded-full">Last 7 days</div>
      </div>

      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <AreaChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366F1" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#6366F1" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="day" tick={{ fill: "#6b7280" }} />
            <YAxis tick={{ fill: "#6b7280" }} />
            <Tooltip />
            <Area type="monotone" dataKey="value" stroke="#6366F1" fill="url(#colorValue)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
