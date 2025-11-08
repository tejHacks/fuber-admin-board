"use client";

import RideAnalyticsChart from "@/components/charts/RideAnalyticsChart";
import RecentRidesTable from "@/components/tables/RecentRidesTable";
import OngoingTripMap from "@/components/maps/OngoingTripMap";
import DriverStatus from "@/components/status/DriverStatus";
import StatCardSection from "@/components/ui/StatCardSection";
import RecentSupportTicketTable from "@/components/tables/RecentSupportTicketTable";
import FlaggedUsersList from "@/components/users/FlaggedUsersList";
import DashboardHeader from "@/components/header/DashBoardHeader";

interface Ticket {
  id: string;
  complainant: string;
  date: string;
  time: string;
  status: "New Ticket" | "Completed" | "Open";
}

interface User {
  id: string;
  name: string;
  rating: number;
  reportCount: number;
  avatarUrl: string;
  type: string;
}

export default function DashboardOverview() {
  const tickets: Ticket[] = [
    { id: '#34784', complainant: 'Rita Anjorin', date: '20 Jun,2025', time: '23:12:54', status: 'New Ticket' },
    { id: '#32435', complainant: 'Michael Timi', date: '23.00', time: '23:12:54', status: 'Completed' },
    { id: '#45345', complainant: 'Daniel James', date: '10.230', time: '23:12:54', status: 'Open' },
    { id: '#45644', complainant: 'Seyi Makinde', date: '12.530', time: '23:12:54', status: 'Completed' },
    { id: '#45346', complainant: 'Daniel James', date: '10.230', time: '23:12:54', status: 'Open' }, // Fixed ID
  ];

  const users: User[] = [
    {
      id: '#34784',
      name: 'Rita Anjorin',
      rating: 4.5,
      reportCount: 2,
      avatarUrl: '/avatars/rita.png',
      type: 'rider',
    },
    {
      id: '#32435',
      name: 'Michael Timi',
      rating: 4.0,
      reportCount: 1,
      avatarUrl: '/avatars/michael.png',
      type: 'driver',
    },
    {
      id: '#45345',
      name: 'Daniel James',
      rating: 3.8,
      reportCount: 3,
      avatarUrl: '/avatars/daniel.png',
      type: 'rider',
    },
    {
      id: '#45644',
      name: 'Seyi Makinde',
      rating: 4.7,
      reportCount: 0,
      avatarUrl: '/avatars/seyi.png',
      type: 'driver',
    },
    {
      id: '#45346',
      name: 'Daniel James',
      rating: 3.9,
      reportCount: 2,
      avatarUrl: '/avatars/daniel2.png',
      type: 'rider',
    },
  ];

  return (
    <div className="space-y-4">
      <DashboardHeader title="Dashboard" actionLabel="All Requests" tagline="Even pearls need polish breaks" />
      <StatCardSection />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RideAnalyticsChart />
        <RecentRidesTable />
        <OngoingTripMap />
        <DriverStatus />
        <RecentSupportTicketTable tickets={tickets} />
        <FlaggedUsersList riders={users} drivers={users} />
      </div>
    </div>
  );
}