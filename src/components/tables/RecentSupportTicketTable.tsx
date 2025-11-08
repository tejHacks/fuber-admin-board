import React from "react";

interface Ticket {
  id: string;
  complainant: string;
  date: string;
  time: string;
  status: "New Ticket" | "Open" | "Completed";
}

interface RecentSupportTicketTableProps {
  tickets: Ticket[];
}

const statusColor = {
  "New Ticket": "bg-orange-100 text-orange-500",
  Completed: "bg-green-100 text-green-500",
  Open: "bg-blue-100 text-blue-500",
};

export default function RecentSupportTicketTable({
  tickets,
}: RecentSupportTicketTableProps) {
  // Remove duplicates (optional safeguard)

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 flex-1">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-900">
          Recent Support Ticket
        </h2>
        <button className="text-sm font-medium text-gray-800 bg-[#E8F6FD] hover:bg-gray-200 rounded-full px-4 py-1 transition">
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-600 text-sm border-b">
              <th className="pb-2 font-semibold">Ticket ID</th>
              <th className="pb-2 font-semibold">Complainant</th>
              <th className="pb-2 font-semibold">Date</th>
              <th className="pb-2 font-semibold">Time</th>
              <th className="pb-2 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <tr
                key={ticket.id}
                className="border-b text-sm text-gray-700 last:border-none"
              >
                <td className="py-4">{ticket.id}</td>
                <td>{ticket.complainant}</td>
                <td>{ticket.date}</td>
                <td>{ticket.time}</td>
                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor[ticket.status]}`}
                  >
                    {ticket.status}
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
