import React, { useState, useEffect, useCallback } from "react";
import { useExpenses } from "../../hooks/useExpenses";
import { Expense, ExpenseFilters } from "../../types";
import SearchBar from "../SearchBar/SearchBar";
import FilterBar from "../FilterBar/FilterBar";
import ExpenseItem from "../ExpenseItem/ExpenseItem";
import Modal from "../Modal/Modal";
import ExpenseForm from "../ExpenseForm/ExpenseForm";
import "./ExpenseList.css";

const defaultFilters: ExpenseFilters = {
  search: "",
  category: "All",
  startDate: "",
  endDate: "",
  page: 1,
};

const ExpenseList: React.FC = () => {
  const { expenses, pagination, loading, error, fetchExpenses, addExpense, updateExpense, deleteExpense, fetchSummary } =
    useExpenses();

  const [filters, setFilters] = useState<ExpenseFilters>(defaultFilters);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [searchTimeout, setSearchTimeout] = useState<ReturnType<typeof setTimeout> | null>(null);

  const loadExpenses = useCallback(
    (f: ExpenseFilters) => {
      fetchExpenses(f);
    },
    [fetchExpenses]
  );

  // Initial load
  useEffect(() => {
    loadExpenses(filters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Debounce search
  const handleSearchChange = (value: string) => {
    const updated = { ...filters, search: value, page: 1 };
    setFilters(updated);

    if (searchTimeout) clearTimeout(searchTimeout);
    const t = setTimeout(() => loadExpenses(updated), 400);
    setSearchTimeout(t);
  };

  const handleFilterChange = (partial: Partial<ExpenseFilters>) => {
    const updated = { ...filters, ...partial };
    setFilters(updated);
    loadExpenses(updated);
  };

  const handleResetFilters = () => {
    setFilters(defaultFilters);
    loadExpenses(defaultFilters);
  };

  const handlePageChange = (page: number) => {
    const updated = { ...filters, page };
    setFilters(updated);
    loadExpenses(updated);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openAddModal = () => {
    setEditingExpense(null);
    setIsModalOpen(true);
  };

  const openEditModal = (expense: Expense) => {
    setEditingExpense(expense);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingExpense(null);
  };

  const handleFormSubmit = async (
    data: Omit<Expense, "_id" | "user" | "createdAt" | "updatedAt">
  ) => {
    if (editingExpense) {
      await updateExpense(editingExpense._id, data);
    } else {
      await addExpense(data);
    }
    closeModal();
    loadExpenses(filters);
    fetchSummary();
  };

  const handleDelete = async (id: string) => {
    await deleteExpense(id);
    loadExpenses(filters);
    fetchSummary();
  };

  const totalPages = pagination?.totalPages || 1;
  const currentPage = filters.page;

  return (
    <div className="expense-list-page">
      <div className="expense-list-header">
        <h1>All Expenses</h1>
        <button className="add-expense-btn" onClick={openAddModal}>
          + Add Expense
        </button>
      </div>

      <div className="expense-controls">
        <div className="search-filter-row">
          <SearchBar
            value={filters.search}
            onChange={handleSearchChange}
            placeholder="Search by title..."
          />
          <FilterBar
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
          />
        </div>
      </div>

      {pagination && (
        <div className="results-info">
          {pagination.totalExpenses} expense{pagination.totalExpenses !== 1 ? "s" : ""} found
        </div>
      )}

      {error && <div className="error-state">{error}</div>}

      {loading ? (
        <div style={{ textAlign: "center", padding: "40px", color: "var(--text-muted)" }}>
          Loading expenses...
        </div>
      ) : expenses.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">💸</div>
          <h3>No expenses found</h3>
          <p>
            {filters.search || filters.category !== "All" || filters.startDate
              ? "Try adjusting your search or filters"
              : "Start by adding your first expense"}
          </p>
          {!filters.search && filters.category === "All" && (
            <button className="add-expense-btn" onClick={openAddModal}>
              + Add your first expense
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="expense-items-list">
            {expenses.map((expense) => (
              <ExpenseItem
                key={expense._id}
                expense={expense}
                onEdit={openEditModal}
                onDelete={handleDelete}
              />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="page-btn"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Previous page"
              >
                ‹
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(
                  (p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1
                )
                .reduce((acc: (number | "...")[], p, i, arr) => {
                  if (i > 0 && p - (arr[i - 1] as number) > 1) acc.push("...");
                  acc.push(p);
                  return acc;
                }, [])
                .map((p, i) =>
                  p === "..." ? (
                    <span key={`ellipsis-${i}`} className="page-info">
                      ...
                    </span>
                  ) : (
                    <button
                      key={p}
                      className={`page-btn ${p === currentPage ? "active" : ""}`}
                      onClick={() => handlePageChange(p as number)}
                    >
                      {p}
                    </button>
                  )
                )}

              <button
                className="page-btn"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label="Next page"
              >
                ›
              </button>
            </div>
          )}
        </>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingExpense ? "Edit Expense" : "Add New Expense"}
      >
        <ExpenseForm
          initialData={editingExpense}
          onSubmit={handleFormSubmit}
          onCancel={closeModal}
        />
      </Modal>
    </div>
  );
};

export default ExpenseList;
