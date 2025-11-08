"use client";

import RidersDashboard from "@/components/dashboard/riders/RidersDashboard";
import DashboardHeader from "@/components/header/DashBoardHeader";
import RidersListTable, { Rider } from "@/components/tables/RidersListTable";
import { useRouter } from "next/navigation";


const dummyRiders: Rider[] = [
  {
    id: "1",
    name: "Ellen Paul",
    avatar: "/assets/ellen-paul.jpg",
    totalTrips: 57641,
    rating: 4.5,
    lastRide: "24 - 06 - 25",
    topCategory: "Economy",
    status: "Active",
  },
  {
    id: "2",
    name: "Dhollie Makanaki",
    avatar: "/assets/dhollie.jpg",
    totalTrips: 57642,
    rating: 4.5,
    lastRide: "24 - 06 - 25",
    topCategory: "VIP",
    status: "Pending",
  },
  {
    id: "3",
    name: "Oluwaseun Vivian",
    avatar: "/assets/james.jpg",
    totalTrips: 57643,
    rating: 4.5,
    lastRide: "24 - 06 - 25",
    topCategory: "Economy",
    status: "Flagged",
  },
  {
    id: "4",
    name: "Janice Judyna",
    avatar: "/assets/james.jpg",
    totalTrips: 57644,
    rating: 4.5,
    lastRide: "24 - 06 - 25",
    topCategory: "Economy",
    status: "Active",
  },
  {
    id: "5",
    name: "McKenna Rose",
    avatar: "/assets/james.jpg",
    totalTrips: 57645,
    rating: 4.5,
    lastRide: "24 - 06 - 25",
    topCategory: "Economy",
    status: "Flagged",
  },
  {
    id: "6",
    name: "Abby Bisola",
    avatar: "/assets/james.jpg",
    totalTrips: 57646,
    rating: 4.5,
    lastRide: "24 - 06 - 25",
    topCategory: "Electric",
    status: "Active",
  },
  {
    id: "7",
    name: "James Omolola",
    avatar: "/assets/james.jpg",
    totalTrips: 57648,
    rating: 4.5,
    lastRide: "24 - 06 - 25",
    topCategory: "Economy",
    status: "Active",
  },
  {
    id: "8",
    name: "James Omolola",
    avatar: "/assets/james.jpg",
    totalTrips: 57649,
    rating: 4.5,
    lastRide: "24 - 06 - 25",
    topCategory: "Economy",
    status: "Active",
  },
  {
    id: "9",
    name: "James Omolola",
    avatar: "/assets/james.jpg",
    totalTrips: 57639,
    rating: 4.5,
    lastRide: "24 - 06 - 25",
    topCategory: "VIP",
    status: "Pending",
  },
  {
    id: "10",
    name: "James Omolola",
    avatar: "/assets/james.jpg",
    totalTrips: 57647,
    rating: 4.5,
    lastRide: "24 - 06 - 25",
    topCategory: "Electric",
    status: "Pending",
  },
]

export default function AdminRidersPage() {
  const router = useRouter()

  const handleViewProfile = (riderId: string) => {
    router.push(`/riders/${riderId}`)
  }
  return (
    <div className="space-y-4">
      <DashboardHeader title="Riders" tagline="Even pearls need polish breaks" actionLabel="All Requests" />
      <RidersDashboard />
       <RidersListTable
        riders={dummyRiders}
        onViewProfile={handleViewProfile}
        itemsPerPage={5}
      />
    </div>
  );
}
