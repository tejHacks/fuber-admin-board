"use client";
import { Search, Bell, ChevronDown } from "lucide-react";
import Image from "next/image";

export default function Topbar() {
  return (
    <header className="flex items-center justify-between bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
      {/* Search Bar */}
      <div className="flex items-center bg-gray-100 rounded-lg px-4 py-3 w-full max-w-md">
        <Search size={20} className="text-gray-400 mr-3" />
        <input
          type="text"
          placeholder="Search Calendar, employee, etc,..."
          className="bg-transparent outline-none text-sm text-gray-700 placeholder-gray-400 w-full"
        />
      </div>

      {/* User Profile Section */}
      <div className="flex items-center space-x-4">
        {/* Notification Bell */}
        <button className="relative p-2 border border-gray-600 rounded-full hover:bg-gray-30 transition">
          <Bell size={22} className="text-gray-700" />
        </button>

        {/* User Profile */}
        <div className="flex items-center space-x-3 cursor-pointer hover:bg-gray-80 rounded-lg px-3 py-2 transition">
          <div className="text-left mr-2">
            <p className="text-sm font-semibold text-gray-800">MaryAnne Oluwaseun</p>
            <p className="text-xs text-gray-500">Admin I</p>
          </div>
          <ChevronDown size={18} className="text-gray-600 self-start mt-1" />
          <Image
            src={"/assets/maryanne.jpg"}
            alt={"MaryAnne Oluwaseun"}
            width={40}
            height={40}
            className="w-10 h-10 rounded-full object-cover"
          />
        </div>
      </div>
    </header>
  );
}