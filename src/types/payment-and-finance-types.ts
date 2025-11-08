export interface FinanceStat {
  id: string
  title: string
  value: string
  unit: string
  icon: "car" | "ban"
  iconColor: "blue" | "green" | "red"
  showViewList?: boolean
  onViewList?: () => void
  isHighlighted?: boolean
}

export interface FinanceStatsGridProps {
  stats: FinanceStat[]
}

export interface FilterOption {
  value: string
  label: string
}

export interface TransactionHistoryFilterProps {
  title?: string
  searchPlaceholder?: string
  selectPlaceholder?: string
  designationOptions?: FilterOption[]
  onSearchChange?: (value: string) => void
  onDesignationChange?: (value: string) => void
}

export type TransactionStatus = "success" | "failed" | "pending"

export interface Transaction {
  id: string
  name: string
  avatarUrl: string
  userType: "rider" | "driver"
  amount: number
  date: string
  time: string
  status: TransactionStatus
}

export interface TransactionHistoryTableProps {
  transactions: Transaction[]
  currentPage?: number
  totalPages?: number
  onPageChange?: (page: number) => void
  onViewDetails?: (transactionId: string) => void
}