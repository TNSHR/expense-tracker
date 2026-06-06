import React from "react";
import { Expense, CATEGORY_COLORS } from "../../types";
import { formatCurrency, formatDate } from "../../utils/formatters";
import "./ExpenseItem.css";

const CATEGORY_ICONS: Record<string, string> = {
  Food: "🍕",
  Transport: "🚗",
  Shopping: "🛍️",
  Entertainment: "🎬",
  Health: "💊",
  Education: "📚",
  Bills: "📋",
  Other: "📦",
};

interface Props {
  expense: Expense;
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

const ExpenseItem: React.FC<Props> = ({ expense, onEdit, onDelete }) => {
  const bgColor = CATEGORY_COLORS[expense.category] + "20";
  const iconColor = CATEGORY_COLORS[expense.category];
  const icon = CATEGORY_ICONS[expense.category] || "📦";

  const handleDeleteClick = () => {
    // Simple confirmation before deleting
    if (window.confirm(`Delete "${expense.title}"?`)) {
      onDelete(expense._id);
    }
  };

  return (
    <div className="expense-item">
      <div className="expense-item-left">
        <div
          className="expense-category-badge"
          style={{ backgroundColor: bgColor }}
          title={expense.category}
        >
          {icon}
        </div>
        <div className="expense-item-info">
          <div className="expense-title">{expense.title}</div>
          <div className="expense-meta">
            <span
              className="expense-category-tag"
              style={{ color: iconColor, backgroundColor: bgColor }}
            >
              {expense.category}
            </span>
            <span className="expense-date">{formatDate(expense.date)}</span>
          </div>
          {expense.description && (
            <div className="expense-description">{expense.description}</div>
          )}
        </div>
      </div>

      <div className="expense-item-right">
        <span className="expense-amount">{formatCurrency(expense.amount)}</span>
        <div className="expense-actions">
          <button
            className="action-btn edit"
            onClick={() => onEdit(expense)}
            aria-label="Edit expense"
            title="Edit"
          >
            ✏️
          </button>
          <button
            className="action-btn delete"
            onClick={handleDeleteClick}
            aria-label="Delete expense"
            title="Delete"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExpenseItem;
