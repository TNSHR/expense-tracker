import React from "react";
import { Expense, CATEGORY_COLORS } from "../../types";
import { formatCurrency, formatDate } from "../../utils/formatters";

interface Props {
  transactions: Expense[];
}

const RecentTransactions: React.FC<Props> = ({ transactions }) => {
  if (transactions.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "32px", color: "var(--text-muted)" }}>
        No transactions yet. Add your first expense!
      </div>
    );
  }

  return (
    <div className="recent-list">
      {transactions.map((tx) => {
        const color = CATEGORY_COLORS[tx.category] || "#6b7280";
        return (
          <div key={tx._id} className="recent-item">
            <div className="recent-item-left">
              <div
                className="recent-category-dot"
                style={{ backgroundColor: color }}
              />
              <div className="recent-item-info">
                <span className="recent-title">{tx.title}</span>
                <span className="recent-meta">
                  {tx.category} · {formatDate(tx.date)}
                </span>
              </div>
            </div>
            <span className="recent-amount">{formatCurrency(tx.amount)}</span>
          </div>
        );
      })}

      <style>{`
        .recent-list { display: flex; flex-direction: column; gap: 4px; }
        .recent-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 0;
          border-bottom: 1px solid var(--border-color);
        }
        .recent-item:last-child { border-bottom: none; }
        .recent-item-left { display: flex; align-items: center; gap: 12px; }
        .recent-category-dot {
          width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0;
        }
        .recent-item-info { display: flex; flex-direction: column; gap: 2px; }
        .recent-title { font-size: 0.9rem; font-weight: 500; color: var(--text-primary); }
        .recent-meta { font-size: 0.8rem; color: var(--text-muted); }
        .recent-amount {
          font-size: 0.95rem; font-weight: 600; color: var(--text-primary);
        }
      `}</style>
    </div>
  );
};

export default RecentTransactions;
