import { Transaction } from "@/types/payment-and-finance-types";

// Sample transaction history data

export const DUMMY_TRANSACTIONS: Transaction[] = [
  {
    id: "57647",
    name: "Ellen Paul",
    avatarUrl: "/assets/avatar.png",
    userType: "rider",
    amount: 7850,
    date: "12 Mar, 2025",
    time: "12:38",
    status: "failed",
  },
  {
    id: "57647",
    name: "Dhollie Makanaki",
    avatarUrl: "/assets/avatar.png",
    userType: "driver",
    amount: 7850,
    date: "12 Mar, 2025",
    time: "12:38",
    status: "success",
  },
  {
    id: "57647",
    name: "Oluwaseun Vivian",
    avatarUrl: "/assets/avatar.png",
    userType: "rider",
    amount: 7850,
    date: "12 Mar, 2025",
    time: "12:38",
    status: "success",
  },
  {
    id: "57647",
    name: "Janice Judyna",
    avatarUrl: "/assets/avatar.png",
    userType: "driver",
    amount: 7850,
    date: "12 Mar, 2025",
    time: "12:38",
    status: "pending",
  },
  {
    id: "57647",
    name: "McKenna Rose",
    avatarUrl: "/assets/avatar.png",
    userType: "rider",
    amount: 7850,
    date: "12 Mar, 2025",
    time: "12:38",
    status: "success",
  },
  {
    id: "57647",
    name: "Abby Bisola",
    avatarUrl: "/assets/avatar.png",
    userType: "driver",
    amount: 7850,
    date: "12 Mar, 2025",
    time: "12:38",
    status: "success",
  },
  {
    id: "57647",
    name: "James Omolola",
    avatarUrl: "/assets/avatar.png",
    userType: "rider",
    amount: 7850,
    date: "12 Mar, 2025",
    time: "12:38",
    status: "success",
  },
  {
    id: "57647",
    name: "James Omolola",
    avatarUrl: "/assets/avatar.png",
    userType: "driver",
    amount: 7850,
    date: "12 Mar, 2025",
    time: "12:38",
    status: "pending",
  },
  {
    id: "57647",
    name: "James Omolola",
    avatarUrl: "/assets/avatar.png",
    userType: "rider",
    amount: 7850,
    date: "12 Mar, 2025",
    time: "12:38",
    status: "success",
  },
  {
    id: "57647",
    name: "Tobias Curtis",
    avatarUrl: "/assets/avatar.png",
    userType: "driver",
    amount: 7850,
    date: "12 Mar, 2025",
    time: "12:38",
    status: "failed",
  },
  {
    id: "57647",
    name: "Little Sims",
    avatarUrl: "/assets/avatar.png",
    userType: "rider",
    amount: 7850,
    date: "12 Mar, 2025",
    time: "12:38",
    status: "success",
  },
]

// Function for pagination
export const paginateTransactions = (
  transactions: Transaction[],
  page: number,
  perPage: number = 10
): Transaction[] => {
  const startIndex = (page - 1) * perPage
  const endIndex = startIndex + perPage
  return transactions.slice(startIndex, endIndex)
}

// Function to calculate total pages
export const getTotalPages = (
  totalItems: number,
  perPage: number = 10
): number => {
  return Math.ceil(totalItems / perPage)
}

// Keeping this Helper function ffor API integration later
export const fetchTransactions = async (
  page: number = 1,
  perPage: number = 10
): Promise<{ transactions: Transaction[]; totalPages: number }> => {
  // TODO: Replace with actual API call
  // const response = await fetch(`/api/transactions?page=${page}&perPage=${perPage}`)
  // return response.json()

  return new Promise((resolve) => {
    setTimeout(() => {
      const paginatedData = paginateTransactions(DUMMY_TRANSACTIONS, page, perPage)
      const totalPages = getTotalPages(DUMMY_TRANSACTIONS.length, perPage)
      resolve({ transactions: paginatedData, totalPages })
    }, 500)
  })
}