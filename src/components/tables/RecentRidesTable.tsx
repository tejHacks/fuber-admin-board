"use client";

import React from "react";

const rides = [
  { id: "#34784", rider: "Rita Anjorin", amount: "$ --", driver: "yet to be assigned", status: "New Request" },
  { id: "#32435", rider: "Michael Timi", amount: "23,00", driver: "Solomon Daniels", status: "Completed" },
  { id: "#45346", rider: "Daniel James", amount: "10,230", driver: "Timothy A", status: "Ongoing" },
  { id: "#45644", rider: "Seyi Makinde", amount: "12,530", driver: "Adeb Ogun Matthew", status: "Cancelled" },
  { id: "#45347", rider: "Daniel James", amount: "10,230", driver: "Timothy A", status: "Ongoing" }, 
  //@Alo, ihad to fix the  duplicate key(id) issue here, its all sorted out now
];

const statusClasses: Record<string, string> = {
  "New Request": "bg-orange-50 text-orange-500",
  Completed: "bg-emerald-50 text-emerald-500",
  Ongoing: "bg-blue-50 text-blue-500",
  Cancelled: "bg-red-50 text-red-500",
};

export default function RecentRidesTable() {
  // remove duplicate IDs
  const uniqueRides = rides.filter(
    (ride, index, self) => index === self.findIndex(r => r.id === ride.id)
  );

  return (
    <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-semibold text-gray-900 text-lg">Recent Rides</h2>
        <button className="px-4 py-2 bg-[#E8F6FD] text-gray-700 text-sm font-medium rounded-2xl hover:bg-gray-200 transition-colors">
          See All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-900 border-b border-gray-200 text-left">
              <th className="py-3 px-2 font-semibold">Ride ID</th>
              <th className="py-3 px-2 font-semibold">Rider</th>
              <th className="py-3 px-2 font-semibold">Amount</th>
              <th className="py-3 px-2 font-semibold">Driver</th>
              <th className="py-3 px-2 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {uniqueRides.map((ride) => (
              <tr key={ride.id} className="border-b border-gray-100 last:border-none">
                <td className="py-4 px-2 text-gray-600">{ride.id}</td>
                <td className="py-4 px-2 text-gray-900">{ride.rider}</td>
                <td className="py-4 px-2 text-gray-900">{ride.amount}</td>
                <td className="py-4 px-2 text-gray-700">{ride.driver}</td>
                <td className="py-4 px-2">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${statusClasses[ride.status]}`}>
                    {ride.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
