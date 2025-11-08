import { SupportTicket } from "@/components/tables/SupportTicketTable";

export const DUMMY_SUPPORT_TICKETS: SupportTicket[] = [
  {
    id: "#TK90213",
    userType: "Rider",
    submittedBy: "Aisha Lawal",
    subject: "Driver arrived late",
    submittedOn: "June 25, 2025",
    status: "Resolved",
  },
  {
    id: "#TK90214",
    userType: "Rider",
    submittedBy: "Aisha Lawal",
    subject: "Driver arrived late",
    submittedOn: "June 25, 2025",
    status: "Open",
  },
  {
    id: "#TK90215",
    userType: "Driver",
    submittedBy: "John Tola",
    subject: "Payment issues",
    submittedOn: "June 23, 2025",
    status: "Open",
  },
  {
    id: "#TK90216",
    userType: "Rider",
    submittedBy: "Tiara David",
    subject: "Driver arrived late",
    submittedOn: "June 25, 2025",
    status: "Pending",
  },
  {
    id: "#TK90217",
    userType: "Rider",
    submittedBy: "Fola anjell",
    subject: "App malfunctioning",
    submittedOn: "June 25, 2025",
    status: "Pending",
  },
  {
    id: "#TK90218",
    userType: "Rider",
    submittedBy: "Aisha Lawal",
    subject: "Driver arrived late",
    submittedOn: "June 25, 2025",
    status: "Pending",
  },
  {
    id: "#TK90219",
    userType: "Rider",
    submittedBy: "Aisha Lawal",
    subject: "Driver arrived late",
    submittedOn: "June 25, 2025",
    status: "Open",
  },
  {
    id: "#TK90220",
    userType: "Driver",
    submittedBy: "Aisha Lawal",
    subject: "Driver arrived late",
    submittedOn: "June 25, 2025",
    status: "Open",
  },
  {
    id: "#TK90221",
    userType: "Rider",
    submittedBy: "Aisha Lawal",
    subject: "Driver arrived late",
    submittedOn: "June 25, 2025",
    status: "Pending",
  },
  {
    id: "#TK90222",
    userType: "Rider",
    submittedBy: "Aisha Lawal",
    subject: "Driver arrived late",
    submittedOn: "June 25, 2025",
    status: "Resolved",
  },
  {
    id: "#TK90223",
    userType: "Rider",
    submittedBy: "Aisha Lawal",
    subject: "Driver arrived late",
    submittedOn: "June 25, 2025",
    status: "Resolved",
  },
  {
    id: "#TK90224",
    userType: "Rider",
    submittedBy: "Aisha Lawal",
    subject: "Driver arrived late",
    submittedOn: "June 25, 2025",
    status: "Resolved",
  },
]

// Function to update ticket status
export function updateTicketStatus(ticketId: string, newStatus: SupportTicket["status"]) {
  const ticketIndex = DUMMY_SUPPORT_TICKETS.findIndex(t => t.id === ticketId)
  if (ticketIndex !== -1) {
    DUMMY_SUPPORT_TICKETS[ticketIndex] = {
      ...DUMMY_SUPPORT_TICKETS[ticketIndex],
      status: newStatus
    }
  }
}

// Function to get a single ticket
export function getTicketById(ticketId: string): SupportTicket | undefined {
  return DUMMY_SUPPORT_TICKETS.find(t => t.id === ticketId)
}