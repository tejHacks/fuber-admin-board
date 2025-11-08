"use client";

import { ArrowRight } from "lucide-react";
import React from "react";

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  accent?: string; // tailwind bg color for icon bubble
  icon?: React.ReactNode;
  actionLabel?: string;
  actionBg?: string;
}

export default function StatCard({
  title,
  value,
  subtitle,
  accent = "bg-[#0B2347]",
  icon,
  actionLabel,
  actionBg = "bg-[#0B2347]",
}: StatCardProps) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm px-6 py-5 flex items-center justify-between transition hover:shadow-md">
      {/* Left content */}
      <div className="flex flex-col justify-center">
        <p className="text-sm text-gray-600 font-medium">{title}</p>
        <div className="flex items-baseline gap-1 mt-2">
          <p className="text-3xl font-semibold text-gray-900">{value}</p>
          {subtitle && <span className="text-sm text-gray-400">{subtitle}</span>}
        </div>
      </div>

      {/* Right content */}
      <div className="flex flex-col items-center justify-between h-full">
        {/* Icon bubble */}
        <div
          className={`p-3 rounded-full text-white ${accent} flex items-center justify-center`}
        >
          {icon}
        </div>

        {/* Action button */}
        {actionLabel && (
          <button
            className={`mt-4 ml-1.5 inline-flex items-center justify-center text-sm font-medium text-white p-2.5 rounded-full ${actionBg} hover:opacity-90 transition-all whitespace-nowrap`}
          >
            {actionLabel}
            <ArrowRight className="w-3 h-3 ml-1.5" strokeWidth={2} />
          </button>
        )}
      </div>
    </div>
  );
}
