"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Users,
  Clock,
  Wallet,
  Headphones,
  FileText,
  Settings,
} from "lucide-react";
import Image from "next/image"
const menuItems = [
  { label: "Overview", icon: LayoutGrid, path: "/dashboard" },
  { label: "Riders", icon: Users, path: "/riders" },
  { label: "Drivers", icon: Users, path: "/drivers" },
  { label: "Trip Management", icon: Clock, path: "/trips" },
  { label: "Finance & Payment", icon: Wallet, path: "/finance" },
  { label: "Support Center", icon: Headphones, path: "/support" },
  { label: "Review & Feedback", icon: FileText, path: "/reviews" },
  { label: "Settings", icon: Settings, path: "/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 bg-[#0F2748] text-white flex flex-col items-start pl-3 py-4 min-h-screen">
      {/* Logo Section */}
      <div className="flex items-center px-6 mb-10 space-x-3">
        <Link href="/" className="flex items-center space-x-2">

          <Image src="/fuber-logo.svg" alt="Fuber Circle Logo"
            width={53}
            height={53}
            priority
            className=" rounded-full w-30 h-30" />
        </Link>
      </div>

      {/* Menu */}
      <nav className="flex flex-col w-full rounded-2xl space-y-2">
        {menuItems.map(({ label, icon: Icon, path }) => {
          const active = pathname === path;

          return (
            <Link
              key={path}
              href={path}
              className={`flex items-center space-x-3 px-3 py-3 text-sm font-medium rounded-l-full transition-all duration-200 ${active
                ? "bg-white text-[#0F2748] shadow-md rounded-2xl"
                : "text-gray-200 hover:bg-[#1a355c] hover:text-white"
                }`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
