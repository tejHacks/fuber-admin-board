"use client";

import React, { useMemo, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  Star,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export type RiderStatus = "Active" | "Pending" | "Flagged";

export interface Rider {
  id: string;
  name: string;
  avatar: string;
  totalTrips: number;
  rating: number;
  lastRide: string;
  topCategory: string;
  status: RiderStatus;
}

export type SortField = "name" | "totalTrips" | "rating" | "lastRide" | "topCategory" | "status";
export type SortDirection = "asc" | "desc" | null;

interface RidersListProps {
  riders: Rider[];
  onViewProfile?: (riderId: string) => void;
  onSearch?: (query: string) => void;
  onFilter?: () => void;
  itemsPerPage?: number;
  defaultPage?: number;
}

const statusStyles: Record<RiderStatus, string> = {
  Active: "bg-green-100 text-green-700",
  Pending: "bg-gray-200 text-gray-700",
  Flagged: "bg-red-100 text-red-700",
};

export default function RidersListTable({
  riders,
  onViewProfile,
  onSearch,
  onFilter,
  itemsPerPage = 10,
  defaultPage = 1,
}: RidersListProps) {
  const [sortField, setSortField] = useState<SortField | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);
  const [currentPage, setCurrentPage] = useState(defaultPage);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      // Cycle through: asc -> desc -> null
      if (sortDirection === "asc") {
        setSortDirection("desc");
      } else if (sortDirection === "desc") {
        setSortDirection(null);
        setSortField(null);
      }
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
    setCurrentPage(1);
  };

  const sortedRiders = useMemo(() => {
    const list = [...riders];
    if (!sortField || !sortDirection) return list;

    return list.sort((a, b) => {
      let aValue: string | number = a[sortField];
      let bValue: string | number = b[sortField];

      // Handle date sorting (expects format like "24 - 06 - 25" or similar)
      if (sortField === "lastRide") {
        aValue = isNaN(Date.parse(a.lastRide))
          ? new Date(a.lastRide.replace(/ - /g, "-")).getTime()
          : Date.parse(a.lastRide);
        bValue = isNaN(Date.parse(b.lastRide))
          ? new Date(b.lastRide.replace(/ - /g, "-")).getTime()
          : Date.parse(b.lastRide);
      }

      // Normalize strings for case-insensitive comparison
      if (typeof aValue === "string") aValue = aValue.toLowerCase();
      if (typeof bValue === "string") bValue = bValue.toLowerCase();

      if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
      if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });
  }, [riders, sortField, sortDirection]);

  const totalPages = Math.max(1, Math.ceil(sortedRiders.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedRiders = sortedRiders.slice(startIndex, endIndex);

  // Keep currentPage valid when riders change
  React.useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [totalPages, currentPage]);

  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const renderSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="h-4 w-4 text-gray-400" />;
    }
    if (sortDirection === "asc") {
      return <ArrowUp className="h-4 w-4 text-gray-700" />;
    }
    return <ArrowDown className="h-4 w-4 text-gray-700" />;
  };

  return (
    <div className="w-full space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-4xl font-bold text-gray-900">Riders List</h1>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 min-w-[280px] sm:min-w-[400px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search Rider's name, ID, Category, e.t.c..."
              className="pl-10 pr-4 py-2 w-full bg-white border-gray-200"
              onChange={(e) => onSearch?.(e.target.value)}
            />
          </div>
          <Button
            variant="outline"
            size="icon"
            className="h-10 w-10 rounded-full bg-blue-100 border-0 hover:bg-blue-200"
            onClick={onFilter}
            aria-label="Filter riders"
          >
            <SlidersHorizontal className="h-5 w-5 text-gray-700" />
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="w-full overflow-hidden rounded-lg border border-gray-200 bg-white">
        {/* Table Header */}
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1.5fr_1fr_1fr] gap-4 bg-gray-50 px-6 py-4 text-sm font-semibold text-gray-700">
          <button
            onClick={() => handleSort("name")}
            className="flex items-center gap-2 text-left hover:text-gray-900 transition-colors"
          >
            Rider
            {renderSortIcon("name")}
          </button>
          <button
            onClick={() => handleSort("totalTrips")}
            className="flex items-center gap-2 text-left hover:text-gray-900 transition-colors"
          >
            Total Trips
            {renderSortIcon("totalTrips")}
          </button>
          <button
            onClick={() => handleSort("rating")}
            className="flex items-center gap-2 text-left hover:text-gray-900 transition-colors"
          >
            Rating
            {renderSortIcon("rating")}
          </button>
          <button
            onClick={() => handleSort("lastRide")}
            className="flex items-center gap-2 text-left hover:text-gray-900 transition-colors"
          >
            Last Ride
            {renderSortIcon("lastRide")}
          </button>
          <button
            onClick={() => handleSort("topCategory")}
            className="flex items-center gap-2 text-left hover:text-gray-900 transition-colors"
          >
            Top Category
            {renderSortIcon("topCategory")}
          </button>
          <button
            onClick={() => handleSort("status")}
            className="flex items-center gap-2 text-left hover:text-gray-900 transition-colors"
          >
            Status
            {renderSortIcon("status")}
          </button>
          <div />
        </div>

        {/* Table Body */}
        <div className="divide-y divide-gray-100">
          {paginatedRiders.length === 0 ? (
            <div className="px-6 py-8 text-center text-gray-500">No riders found.</div>
          ) : (
            paginatedRiders.map((rider, index) => {
              const avatarSrc = rider.avatar && rider.avatar.trim() !== "" ? rider.avatar : "/placeholder.svg";
              return (
                <div
                  key={rider.id}
                  className={cn(
                    "grid grid-cols-[2fr_1fr_1fr_1fr_1.5fr_1fr_1fr] gap-4 px-6 py-4 items-center",
                    index % 2 === 0 ? "bg-white" : "bg-gray-50",
                  )}
                >
                  {/* Rider */}
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={avatarSrc} alt={rider.name} />
                      <AvatarFallback>
                        {rider.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium text-gray-900">{rider.name}</span>
                  </div>

                  {/* Total Trips */}
                  <div className="text-gray-700">{rider.totalTrips.toLocaleString()}</div>

                  {/* Rating */}
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-orange-400 text-orange-400" />
                    <span className="font-medium text-gray-900">{rider.rating}</span>
                  </div>

                  {/* Last Ride */}
                  <div className="text-gray-700">{rider.lastRide}</div>

                  {/* Top Category */}
                  <div className="text-gray-700">{rider.topCategory}</div>

                  {/* Status */}
                  <div>
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium",
                        statusStyles[rider.status],
                      )}
                    >
                      {rider.status}
                    </span>
                  </div>

                  {/* Action */}
                  <div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-full border-gray-400 text-gray-900 hover:bg-gray-50 bg-transparent"
                      onClick={() => onViewProfile?.(rider.id)}
                    >
                      View Profile
                    </Button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-gray-50">
          <div className="text-sm text-gray-600">
            {sortedRiders.length === 0 ? (
              "Showing 0 entries"
            ) : (
              <>
                Showing {startIndex + 1} to {Math.min(endIndex, sortedRiders.length)} of {sortedRiders.length} riders
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
              className="h-8 w-8 p-0 bg-transparent"
              aria-label="Previous page"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(page)}
                  className={cn("h-8 w-8 p-0", currentPage === page && "bg-gray-900 text-white hover:bg-gray-800")}
                  aria-current={currentPage === page ? "page" : undefined}
                >
                  {page}
                </Button>
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="h-8 w-8 p-0 bg-transparent"
              aria-label="Next page"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}