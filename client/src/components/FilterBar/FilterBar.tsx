import React from "react";
import { CATEGORIES } from "../../types";
import { ExpenseFilters } from "../../types";
import "./FilterBar.css";

interface Props {
  filters: ExpenseFilters;
  onFilterChange: (filters: Partial<ExpenseFilters>) => void;
  onReset: () => void;
}

const FilterBar: React.FC<Props> = ({ filters, onFilterChange, onReset }) => {
  const hasActiveFilters =
    filters.category !== "All" || filters.startDate || filters.endDate;

  return (
    <div className="filter-bar">
      <select
        className="filter-select"
        value={filters.category}
        onChange={(e) => onFilterChange({ category: e.target.value, page: 1 })}
        aria-label="Filter by category"
      >
        <option value="All">All Categories</option>
        {CATEGORIES.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <input
        type="date"
        className="date-input"
        value={filters.startDate}
        onChange={(e) => onFilterChange({ startDate: e.target.value, page: 1 })}
        aria-label="Start date"
        title="From date"
      />

      <input
        type="date"
        className="date-input"
        value={filters.endDate}
        onChange={(e) => onFilterChange({ endDate: e.target.value, page: 1 })}
        aria-label="End date"
        title="To date"
      />

      {hasActiveFilters && (
        <button className="filter-reset-btn" onClick={onReset}>
          Reset Filters
        </button>
      )}
    </div>
  );
};

export default FilterBar;
