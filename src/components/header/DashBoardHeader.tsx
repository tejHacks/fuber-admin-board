"use client";

import { Sparkles, Search } from "lucide-react";
import { useState } from "react";

interface DashboardHeaderProps {
  title: string;
  titleFont?: string;
  tagline?: string;
  actionLabel?: string;
  actionIcon?: React.ReactNode;
  onAction?: () => void;
  buttonVariant?: 'default' | 'primary' | 'outline';
  showSearch?: boolean;
  searchPlaceholder?: string;
  onSearch?: (searchTerm: string) => void;
}

export default function DashboardHeader({
  title,
  titleFont = "font-satoshi",
  tagline = "Even pearls need polish breaks",
  actionLabel,
  onAction,
  buttonVariant = 'default',
  showSearch = false,
  searchPlaceholder = "This week",
  onSearch,
}: DashboardHeaderProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const buttonStyles = {
    default: "text-xl bg-white border border-gray-200 hover:bg-gray-50",
    primary: "text-xl bg-[#11294c] text-white hover:bg-gray-800",
    outline: "text-xl border-2 border-gray-900 hover:bg-gray-50"
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (onSearch) {
      onSearch(value);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchTerm);
    }
  };

  return (
    <div className="flex items-start justify-between mb-6 gap-4">
      <div className="flex-shrink-0">
        <h1 className={`text-3xl font-bold ${titleFont} text-gray-900`}>{title}</h1>
        {tagline && (
          <p className="text-xl text-gray-950">
            {tagline}
            <Sparkles className="w-4 h-4 inline-block ml-1 text-green-500" />
          </p>
        )}
      </div>

      {/* Right side actions */}
      <div className="flex items-center gap-3">
        {/* Search Input */}
        {showSearch && (
          <form onSubmit={handleSearchSubmit} className="relative">
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={handleSearchChange}
                placeholder={searchPlaceholder}
                className="pl-4 pr-12 py-3 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-300 text-base w-72 bg-white shadow-sm"
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
            {showSearch}
          </form>
          
        )}

        {/* Action Button */}
        {actionLabel && (
          <button 
            onClick={onAction}
            className={`${buttonStyles[buttonVariant]} text-2xl px-4 py-2 rounded-md shadow-sm flex items-center gap-1.5 transition-all duration-200 whitespace-nowrap`}
          >
            {actionLabel}
          </button>
        )}
      </div>
    </div>
  );
}