"use client";

import React from "react";
import { ChevronDown, Hotel, MapPin } from "lucide-react";

interface MapLocation {
  name: string;
  type: "hotel" | "hospital" | "school";
  color: "pink" | "red" | "gray";
  position: { 
    top?: string; 
    left?: string; 
    right?: string; 
    bottom?: string; 
  };
}

interface MapsProps {
  title?: string;
  filterLabel?: string;
  locations?: MapLocation[];
}

const defaultLocations: MapLocation[] = [
  { name: "Peace Hostel", type: "hotel", color: "pink", position: { top: "15%", left: "28%" } },
  { name: "nity Clinic", type: "hospital", color: "red", position: { top: "25%", left: "12%" } },
  { name: "Downtown lodge", type: "hotel", color: "pink", position: { top: "50%", left: "20%" } },
  { name: "Active Fusi Fitness G", type: "school", color: "gray", position: { top: "22%", right: "15%" } },
  { name: "Emerald Springs School, Akure", type: "school", color: "gray", position: { top: "48%", left: "50%" } },
];

export default function OngoingTripMap({
  title = "Maps",
  filterLabel = "Ongoing Trips",
  locations = defaultLocations,
}: MapsProps) {
  const getIconBg = (color: string) => {
    switch (color) {
      case "pink":
        return "bg-pink-500";
      case "red":
        return "bg-red-500";
      case "gray":
        return "bg-gray-400";
      default:
        return "bg-gray-400";
    }
  };

  const getTextColor = (color: string) => {
    switch (color) {
      case "pink":
        return "text-pink-500";
      case "red":
        return "text-red-500";
      case "gray":
        return "text-gray-600";
      default:
        return "text-gray-600";
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "hotel":
        return <Hotel className="w-4 h-4" />;
      case "hospital":
        return <span className="text-white font-bold text-sm">H</span>;
      case "school":
        return <MapPin className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-cyan-50 text-cyan-600 text-sm font-medium rounded-lg hover:bg-cyan-100 transition-colors">
          {filterLabel}
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* Map Container */}
      <div className="relative bg-gray-50 rounded-2xl overflow-hidden h-96">
        {/* Map background with street lines */}
        <div className="absolute inset-0">
          <svg className="w-full h-full" viewBox="0 0 600 400">
            {/* Street lines */}
            {Array.from({ length: 20 }).map((_, i) => (
              <line
                key={`h-${i}`}
                x1="0"
                y1={i * 20}
                x2="600"
                y2={i * 20}
                stroke="#e5e7eb"
                strokeWidth="1"
              />
            ))}
            {Array.from({ length: 30 }).map((_, i) => (
              <line
                key={`v-${i}`}
                x1={i * 20}
                y1="0"
                x2={i * 20}
                y2="400"
                stroke="#e5e7eb"
                strokeWidth="1"
              />
            ))}
            {/* Diagonal streets */}
            <line x1="100" y1="0" x2="400" y2="400" stroke="#e5e7eb" strokeWidth="1.5" />
            <line x1="500" y1="0" x2="200" y2="400" stroke="#e5e7eb" strokeWidth="1.5" />
          </svg>
        </div>

        {/* Location markers */}
        {locations.map((location, index) => (
          <div
            key={index}
            className="absolute"
            style={location.position}
          >
            <div className="flex items-center gap-2">
              <span className={`font-semibold text-sm whitespace-pre-line ${getTextColor(location.color)}`}>
                {location.name}
              </span>
              <div
                className={`${getIconBg(
                  location.color
                )} rounded-full w-8 h-8 flex items-center justify-center text-white shadow-md`}
              >
                {getIcon(location.type)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}