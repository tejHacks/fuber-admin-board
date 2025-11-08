"use client";

import React from "react";
import { ChevronDown, Hotel, MapPin } from "lucide-react";

interface DriverStatusProps {
  title?: string;
  filterLabel?: string;
  onlineCount?: number;
  offlineCount?: number;
}

export default function DriverStatus({
  title = "Driver Status",
  filterLabel = "This Week",
  onlineCount = 75,
  offlineCount = 25,
}: DriverStatusProps) {
  const total = onlineCount + offlineCount;
  const onlinePercentage = (onlineCount / total) * 100;
  const offlinePercentage = (offlineCount / total) * 100;

  return (
    <div className="bg-gray-900 rounded-3xl shadow-sm border border-gray-800 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-white text-gray-900 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors">
          {filterLabel}
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* Radial Chart */}
      <div className="relative flex items-center justify-center h-80">
        <svg className="w-full h-full" viewBox="0 0 200 200">
          {/* Background circle */}
          <circle
            cx="100"
            cy="100"
            r="70"
            fill="none"
            stroke="#1f2937"
            strokeWidth="2"
          />

          {/* Grid lines */}
          {[0, 20, 40, 60, 80, 100].map((value) => {
            const radius = 30 + (value / 100) * 40;
            return (
              <circle
                key={value}
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke="#374151"
                strokeWidth="0.5"
                strokeDasharray="2,2"
              />
            );
          })}

          {/* Axis lines */}
          <line x1="100" y1="30" x2="100" y2="170" stroke="#374151" strokeWidth="0.5" />
          <line x1="30" y1="100" x2="170" y2="100" stroke="#374151" strokeWidth="0.5" />

          {/* Online arc (yellow) */}
          <path
            d={describeArc(100, 100, 60, -90, -90 + (onlinePercentage / 100) * 360)}
            fill="none"
            stroke="#fbbf24"
            strokeWidth="20"
            strokeLinecap="round"
          />

          {/* Offline arc (coral/salmon) */}
          <path
            d={describeArc(
              100,
              100,
              60,
              -90 + (onlinePercentage / 100) * 360,
              -90 + 360
            )}
            fill="none"
            stroke="#ff8b7b"
            strokeWidth="20"
            strokeLinecap="round"
          />

          {/* Center labels */}
          <text x="100" y="95" textAnchor="middle" fill="#9ca3af" fontSize="10">
            Online
          </text>
          <text x="100" y="110" textAnchor="middle" fill="#9ca3af" fontSize="10">
            offline
          </text>

          {/* Scale labels */}
          <text x="100" y="25" textAnchor="middle" fill="#6b7280" fontSize="8">
            0
          </text>
          <text x="180" y="105" textAnchor="middle" fill="#6b7280" fontSize="8">
            20
          </text>
          <text x="100" y="180" textAnchor="middle" fill="#6b7280" fontSize="8">
            40
          </text>
          <text x="20" y="105" textAnchor="middle" fill="#6b7280" fontSize="8">
            60
          </text>
          <text x="145" y="60" textAnchor="middle" fill="#6b7280" fontSize="8">
            80
          </text>
          <text x="55" y="145" textAnchor="middle" fill="#6b7280" fontSize="8">
            100
          </text>
        </svg>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-2 mt-4">
        <div className="w-2 h-2 rounded-full bg-blue-500"></div>
        <span className="text-xs text-gray-400">Drivers Status</span>
      </div>
    </div>
  );
}

// Helper function to create arc paths
function describeArc(x: number, y: number, radius: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(x, y, radius, endAngle);
  const end = polarToCartesian(x, y, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`;
}

function polarToCartesian(centerX: number, centerY: number, radius: number, angleInDegrees: number) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}

// Default data
// const defaultLocations: MapLocation[] = [
//   { name: "Peace Hostel", type: "hotel", color: "pink", position: { top: "15%", left: "28%" } },
//   { name: "nity Clinic", type: "hospital", color: "red", position: { top: "25%", left: "12%" } },
//   { name: "Downtown lodge", type: "hotel", color: "pink", position: { top: "50%", left: "20%" } },
//   { name: "Active Fusi\nFitness G", type: "school", color: "gray", position: { top: "22%", right: "15%" } },
//   { name: "Emerald Springs\nSchool, Akure", type: "school", color: "gray", position: { top: "48%", left: "50%" } },
// ];