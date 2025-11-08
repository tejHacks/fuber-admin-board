"use client";

import React, { useState } from 'react';
import { Ban, Clock, Car, X, Mail, Phone, MapPin, Calendar } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import Image from "next/image";

// Define the Driver type based on the drivers array structure
type Driver = {
  name: string;
  trips: number;
  rating: number;
  lastRide: string;
  category: string;
  status: string;
};

// User Profile Modal with typed props
const UserProfileModal = ({ isOpen, onClose, driver }: { isOpen: boolean; onClose: () => void; driver: Driver | null }) => {
  if (!isOpen || !driver) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl animate-slideUp">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-900">Driver Profile</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Profile Header */}
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-gray-300 flex items-center justify-center text-white text-2xl font-bold">
              {driver.name.charAt(0)}
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">{driver.name}</h3>
              <p className="text-gray-500">Driver ID: #{driver.trips}</p>
              <div className="flex items-center gap-1 mt-1">
                <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.963a1 1 0 00.95.69h4.16c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.963c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.54-1.118l1.287-3.963a1 1 0 00-.364-1.118L2.98 9.39c-.783-.57-.38-1.81.588-1.81h4.16a1 1 0 00.95-.69l1.286-3.963z" />
                </svg>
                <span className="text-gray-700 font-medium">{driver.rating}</span>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">Total Trips</p>
              <p className="text-2xl font-bold text-gray-900">{driver.trips.toLocaleString()}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">Category</p>
              <p className="text-2xl font-bold text-gray-900">{driver.category}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">Status</p>
              <span
                className={`inline-flex px-3 py-1 text-sm font-medium rounded-full ${
                  driver.status === 'Active'
                    ? 'bg-green-100 text-green-700'
                    : driver.status === 'Pending'
                    ? 'bg-gray-200 text-gray-700'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                {driver.status}
              </span>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-900">Contact Information</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-3 text-gray-600">
                <Mail size={18} />
                <span>{driver.name.toLowerCase().replace(' ', '.')}@fuber.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Phone size={18} />
                <span>+234 801 234 5678</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <MapPin size={18} />
                <span>Lagos, Nigeria</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Calendar size={18} />
                <span>Last Ride: {driver.lastRide}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <button className="flex-1 bg-gray-900 text-white py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium">
              Send Message
            </button>
            <button className="flex-1 border border-gray-300 text-gray-900 py-3 rounded-lg hover:bg-gray-50 transition-colors font-medium">
              View Trip History
            </button>
          </div>
        </div>

        <style jsx>{`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes slideUp {
            from { 
              opacity: 0;
              transform: translateY(20px);
            }
            to { 
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fadeIn {
            animation: fadeIn 0.2s ease-out;
          }
          .animate-slideUp {
            animation: slideUp 0.3s ease-out;
          }
        `}</style>
      </div>
    </div>
  );
};

// Donut Chart with 64k in Center
const DriversCategoriesChart = ({ }: { total: string }) => {
  const data = [
    { name: "Economy", value: 16647, color: "#06B6D4" },
    { name: "VIP", value: 13951, color: "#FB7185" },
    { name: "Electric", value: 16647, color: "#8B5CF6" },
  ];

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm h-full flex flex-col">
      <div className="flex items-center justify-between mb-10">
        <h3 className="text-lg font-semibold text-gray-900">Drivers Categories</h3>
      </div>

      <div className="flex-1 pb-4 min-h-64 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius="60%"
              outerRadius="120%"
              paddingAngle={3}
              cornerRadius={8}
              dataKey="value"
              stroke="#fff"
              strokeWidth={2}
            >
              {data.map((entry, i) => (
                <Cell key={`cell-${i}`} fill={entry.color} />
              ))}
            </Pie>

            {/* 64k in Center */}
            <text
              x="50%"
              y="45%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="text-3xl font-medium fill-gray-900"
            >
              64k
            </text>
            <text
              x="50%"
              y="55%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="text-xs fill-gray-500"
            >
              Drivers
            </text>

            <Tooltip />
            <Legend
              verticalAlign="bottom"
              height={36}
              iconType="circle"
              formatter={(value) => (
                <span className="text-sm text-gray-700">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// Main Dashboard
export default function DriversDashboard() {
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const drivers: Driver[] = [
    { name: "Ellen Paul", trips: 57647, rating: 4.5, lastRide: "24 - 06 - 25", category: "Economy", status: "Active" },
    { name: "Dholie Makanaki", trips: 57647, rating: 4.5, lastRide: "24 - 06 - 25", category: "VIP", status: "Pending" },
    { name: "Oluwaseun Vivian", trips: 57647, rating: 4.5, lastRide: "24 - 06 - 25", category: "Economy", status: "Flagged" },
    { name: "Janice Judyna", trips: 57647, rating: 4.5, lastRide: "24 - 06 - 25", category: "Economy", status: "Active" },
    { name: "McKenna Rose", trips: 57647, rating: 4.5, lastRide: "24 - 06 - 25", category: "Economy", status: "Flagged" },
    { name: "Abby Bisola", trips: 57647, rating: 4.5, lastRide: "24 - 06 - 25", category: "Electric", status: "Active" },
    ...Array.from({ length: 8 }, () => ({
      name: "James Omolola",
      trips: 57647,
      rating: 4.5,
      lastRide: "24 - 06 - 25",
      category: "Economy",
      status: "Active",
    })),
    { name: "Tobias Curtis", trips: 57647, rating: 4.5, lastRide: "24 - 06 - 25", category: "VIP", status: "Pending" },
    { name: "Little Sims", trips: 57647, rating: 4.5, lastRide: "24 - 06 - 25", category: "Electric", status: "Pending" },
  ];

  const handleViewProfile = (driver: Driver) => {
    setSelectedDriver(driver);
    setIsModalOpen(true);
  };

  return (
    <div className="px-3 py-4 space-y-6 bg-gray-50 min-h-screen">
      {/* Top Row: 4 Cards + Donut Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left: 4 Cards Section */}
        <div className="lg:col-span-2">
          <div className="grid grid-cols-2 gap-3">
            {/* Total Drivers */}
            <div className="bg-white rounded-xl px-2 p-2 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200">
              <p className="text-md text-black mb-1">Total Drivers</p>
              <p className="text-4xl font-medium text-gray-800 font-lora">64k</p>
              <p className="text-xs text-black mt-1 ml-10">Drivers</p>
            </div>

            {/* Awaiting Approval */}
            <div className="relative bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200">
              <div className="absolute top-4 right-4 bg-teal-500 rounded-full p-2">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <p className="text-sm text-black mb-1">Awaiting Approval</p>
              <p className="text-4xl font-medium text-gray-800 font-lora">4k</p>
              <p className="text-xs text-black mt-1">Drivers</p>
              <button className="mt-3 px-3 py-1.5 bg-gray-900 text-white text-xs font-medium rounded-lg hover:bg-gray-800">
                View Request
              </button>
            </div>

            {/* Online Drivers */}
            <div className="relative bg-white rounded-xl px-4 p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200">
              <div className="absolute top-4 right-4 bg-green-500 rounded-full p-2">
                <Car className="w-5 h-5 text-white" />
              </div>
              <p className="text-sm text-black mb-1">Online Drivers</p>
              <p className="text-4xl font-medium text-gray-800 font-lora">45k</p>
              <p className="text-xs text-black mt-1">Drivers</p>
            </div>

            {/* Flagged Drivers */}
            <div className="relative bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200">
              <div className="absolute top-4 right-4 bg-red-500 rounded-full p-2">
                <Ban className="w-5 h-5 text-white" />
              </div>
              <p className="text-sm text-black mb-1">Flagged Drivers</p>
              <p className="text-4xl font-medium text-gray-800 font-lora">12k</p>
              <div className="text-xs text-black mt-1">Drivers</div>
            </div>
          </div>
        </div>

        {/* Right: Donut Chart */}
        <div className="lg:col-span-1">
          <DriversCategoriesChart total={""} />
        </div>
      </div>

      {/* Drivers List Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Drivers List</h2>
          <div className="flex items-center space-x-2">
            <input
              type="text"
              placeholder="Search Drivers name, ID, Category, e.t.c..."
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button className="p-2 text-gray-500 hover:text-gray-700">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3">Driver</th>
                <th className="px-6 py-3">Total Trips</th>
                <th className="px-6 py-3">Rating</th>
                <th className="px-6 py-3">Last Ride</th>
                <th className="px-6 py-3">Category</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {drivers.map((driver, i) => (
                <tr key={i} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 flex items-center space-x-3">
                    <Image
                   src="/assets/image.svg"
                      alt={`${driver.name}'s profile`}
                      className="w-10 h-10 rounded-full object-cover"
                       width={10}
                    height={12}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = `https://via.placeholder.com/40?text=${driver.name.charAt(0)}`; // Fallback
                      }}
                    />
                    <span className="font-medium text-gray-900">{driver.name}</span>
                  </td>
                  <td className="px-6 py-4">{driver.trips.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className="flex items-center">
                      <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.963a1 1 0 00.95.69h4.16c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.963c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.54-1.118l1.287-3.963a1 1 0 00-.364-1.118L2.98 9.38c-.783-.57-.38-1.81.588-1.81h4.16a1 1 0 00.95-.69l1.286-3.963z" />
                      </svg>
                      {driver.rating}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500">{driver.lastRide}</td>
                  <td className="px-6 py-4">{driver.category}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        driver.status === "Active"
                          ? "bg-green-100 text-green-800"
                          : driver.status === "Pending"
                          ? "bg-gray-100 text-gray-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {driver.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
    <button
        onClick={() => handleViewProfile(driver)}
        className="
            // Match the Figma styles and image
            text-[#11294c]         
            border-2 border-[#11294c]
            font-medium           
            text-sm                
            py-1 px-4             
            rounded-full            
            hover:bg-[#11294c]/5   
            transition duration-150
        "
    >
        View Profile
    </button>
</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-3 bg-gray-50 flex items-center justify-between text-sm text-gray-600">
          <span>Showing 1 to 10 of 20 entries</span>
          <div className="flex space-x-1">
            <button className="px-3 py-1 rounded bg-white border border-gray-300">1</button>
            <button className="px-3 py-1 rounded bg-white border border-gray-300">2</button>
            <span className="px-2 py-1">...</span>
            <button className="px-3 py-1 rounded bg-white border border-gray-300">5</button>
          </div>
        </div>
      </div>

      {/* User Profile Modal */}
      <UserProfileModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        driver={selectedDriver}
      />
    </div>
  );
}