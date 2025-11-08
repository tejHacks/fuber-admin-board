"use client";

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/Card";
import { Search, X } from "lucide-react";

export default function RidersHeatMapCard() {
  const [showSearch, setShowSearch] = useState(false);

  return (
    <>
      <Card className="flex flex-col rounded-2xl shadow-sm w-full h-full overflow-hidden relative">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5">
          <h3 className="text-lg font-semibold text-gray-900">Users Heat Map</h3>

          {/* Search Icon */}
          <div
            onClick={() => setShowSearch(true)}
            className="relative -translate-x-3 w-8 h-8 flex items-center justify-center rounded-full border border-gray-200 bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4 text-gray-800" />
          </div>
        </div>

        {/* Content */}
        <CardContent className="flex-1 flex flex-col justify-between px-5 pb-5 pt-3">
          {/* Heatmap Image with Gradient Overlay */}
          <div className="relative w-full h-40 rounded-xl overflow-hidden border border-gray-100">
            <Image
              src="/assets/heatmap.png"
              alt="Users Heat Map"
              fill
              className="object-contain"
              priority
            />
          </div>

          {/* Legend */}
          <div className="flex justify-center gap-6 mt-4 text-sm">
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-full bg-red-500" /> High
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-full bg-amber-400" /> Medium
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-full bg-green-600" /> Low
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Search Modal */}
      {showSearch && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center pt-20 px-4"
          onClick={(e) => {
            // Close modal when clicking on the backdrop (outside the modal content)
            if (e.target === e.currentTarget) {
              setShowSearch(false);
            }
          }}
        >
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 animate-in fade-in slide-in-from-top-4 duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Search Region</h3>
              <button
                onClick={() => setShowSearch(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search for a region..."
                className="w-full pl-10 pr-4 py-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                autoFocus
              />
            </div>

            {/* Optional: Recent Searches or Suggestions */}
            <div className="mt-4 space-y-2">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Recent Searches</p>
              <div className="space-y-1">
                {["Lagos", "Ikorodu", "Lekki"].map((region) => (
                  <button
                    key={region}
                    onClick={() => {
                      // Handle region selection
                      setShowSearch(false);
                    }}
                    className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    {region}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}