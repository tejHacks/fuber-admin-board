"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Star } from "lucide-react";

interface User {
  id: string;
  name: string;
  rating: number;
  reportCount: number;
  avatarUrl: string;
  type: string;
}

interface FlaggedUsersListProps {
  riders: User[];
  drivers: User[];
}

export default function FlaggedUsersList({
  riders,
  drivers,
}: FlaggedUsersListProps) {
  const [activeTab, setActiveTab] = useState<"Riders" | "Drivers">("Riders");
  const users = activeTab === "Riders" ? riders : drivers;

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 flex-1">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Flagged Users</h2>
        <button className="text-sm font-medium text-gray-800 bg-[#E8F6FD] hover:bg-gray-200 rounded-full px-4 py-1 transition">
          View All
        </button>
      </div>

      {/* Riders & Drivers Tabs*/}
      <div className="flex justify-center mb-5">
        <div className="flex items-center bg-[#F4F7FB] rounded-full p-1 border border-gray-600">
          <button
            onClick={() => setActiveTab("Riders")}
            className={`px-6 py-2 text-sm font-semibold rounded-full transition-all duration-200 ${
              activeTab === "Riders"
                ? "bg-[#1D7BA1] text-white shadow-sm"
                : "text-gray-700"
            }`}
          >
            Riders
          </button>
          <button
            onClick={() => setActiveTab("Drivers")}
            className={`px-6 py-2 text-sm font-semibold rounded-full transition-all duration-200 ${
              activeTab === "Drivers"
                ? "bg-[#1D7BA1] text-white shadow-sm"
                : "text-gray-700"
            }`}
          >
            Drivers
          </button>
        </div>
      </div>

      {/* Users List */}
      <div className="space-y-4">
        {users.map((user) => (
          <div
            key={user.id}
            className="flex items-center justify-between border-b pb-3 last:border-none"
          >
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden">
                <Image
                  src={user.avatarUrl}
                  alt={user.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-medium text-gray-800 flex items-center gap-1">
                  {user.name} <small className="w-1.5 h-1.5 bg-gray-900 rounded-2xl fill-yellow-400" ></small>
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span className="text-gray-600 text-sm">{user.rating}</span>
                </p>
                <p className="text-xs text-gray-500">
                  Reported {user.reportCount} times
                </p>
              </div>
            </div>
            <button className="text-sm font-medium text-gray-600 hover:underline">
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}