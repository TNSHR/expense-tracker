import { useState, useCallback } from "react";
import api from "../utils/api";
import { Expense, ExpenseSummary, PaginationInfo, ExpenseFilters } from "../types";

export const useExpenses = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [summary, setSummary] = useState<ExpenseSummary | null>(null);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchExpenses = useCallback(async (filters: Partial<ExpenseFilters> = {}) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (filters.search) params.append("search", filters.search);
      if (filters.category && filters.category !== "All") params.append("category", filters.category);
      if (filters.startDate) params.append("startDate", filters.startDate);
      if (filters.endDate) params.append("endDate", filters.endDate);
      if (filters.page) params.append("page", filters.page.toString());
      params.append("limit", "10");

      const { data } = await api.get(`/expenses?${params}`);
      setExpenses(data.expenses);
      setPagination(data.pagination);
    } catch {
      setError("Failed to load expenses. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchSummary = useCallback(async () => {
    try {
      const { data } = await api.get("/expenses/summary");
      setSummary(data);
    } catch {
      console.error("Failed to load summary", error);
    }
  }, []);

  const addExpense = async (expenseData: Omit<Expense, "_id" | "user" | "createdAt" | "updatedAt">) => {
    const { data } = await api.post("/expenses", expenseData);
    return data.expense;
  };

  const updateExpense = async (id: string, expenseData: Partial<Expense>) => {
    const { data } = await api.put(`/expenses/${id}`, expenseData);
    return data.expense;
  };

  const deleteExpense = async (id: string) => {
    await api.delete(`/expenses/${id}`);
  };

  return {
    expenses,
    summary,
    pagination,
    loading,
    error,
    fetchExpenses,
    fetchSummary,
    addExpense,
    updateExpense,
    deleteExpense,
  };
};
