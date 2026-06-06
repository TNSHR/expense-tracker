export type ExpenseCategory =
  | "Food"
  | "Transport"
  | "Shopping"
  | "Entertainment"
  | "Health"
  | "Education"
  | "Bills"
  | "Other";

export interface Expense {
  _id: string;
  user: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  description?: string;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
}

export interface ExpenseSummary {
  totalExpenses: number;
  monthlyExpenses: number;
  lastMonthExpenses: number;
  byCategory: CategoryData[];
  monthlyTrend: MonthlyTrend[];
  recentTransactions: Expense[];
}

export interface CategoryData {
  _id: string;
  total: number;
  count: number;
}

export interface MonthlyTrend {
  _id: { year: number; month: number };
  total: number;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalExpenses: number;
  hasMore: boolean;
}

export interface ExpenseFilters {
  search: string;
  category: string;
  startDate: string;
  endDate: string;
  page: number;
}

export const CATEGORIES: ExpenseCategory[] = [
  "Food",
  "Transport",
  "Shopping",
  "Entertainment",
  "Health",
  "Education",
  "Bills",
  "Other",
];

export const CATEGORY_COLORS: Record<string, string> = {
  Food: "#ef4444",
  Transport: "#f97316",
  Shopping: "#eab308",
  Entertainment: "#22c55e",
  Health: "#06b6d4",
  Education: "#3b82f6",
  Bills: "#8b5cf6",
  Other: "#6b7280",
};
