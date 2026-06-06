import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useExpenses } from "../../hooks/useExpenses";
import { useAuth } from "../../context/AuthContext";
import { formatCurrency, getPercentageChange } from "../../utils/formatters";
import Charts from "../Charts/Charts";
import RecentTransactions from "./RecentTransactions";
import "./Dashboard.css";

const Dashboard: React.FC = () => {
  const { summary, fetchSummary } = useExpenses();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchSummary();
  }, [fetchSummary]);

  const percentChange = summary
    ? getPercentageChange(summary.monthlyExpenses, summary.lastMonthExpenses)
    : 0;

  const currentHour = new Date().getHours();
  const greeting =
    currentHour < 12 ? "Good morning" : currentHour < 17 ? "Good afternoon" : "Good evening";
     console.log("Dashboard Summary:", summary);
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>
          {greeting}, {user?.name?.split(" ")[0]} 👋
        </h1>
        <p>Here's your financial overview for today</p>
      </div>

      {!summary ? (
        <div className="loading-state">
          <div className="spinner" />
          <span>Loading your dashboard...</span>
        </div>
      ) : (
        <>
          {/* Summary Stats */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-card-top">
                <span className="stat-label">Total Expenses</span>
                <div className="stat-icon blue">📊</div>
              </div>
              <div className="stat-amount">{formatCurrency(summary.totalExpenses)}</div>
              <div className="stat-change neutral">All time spending</div>
            </div>

            <div className="stat-card">
              <div className="stat-card-top">
                <span className="stat-label">This Month</span>
                <div className="stat-icon orange">📅</div>
              </div>
              <div className="stat-amount">{formatCurrency(summary.monthlyExpenses)}</div>
              <div
                className={`stat-change ${
                  percentChange > 0 ? "positive" : percentChange < 0 ? "negative" : "neutral"
                }`}
              >
                {percentChange > 0 ? "↑" : percentChange < 0 ? "↓" : "—"}{" "}
                {Math.abs(percentChange)}% vs last month
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-card-top">
                <span className="stat-label">Last Month</span>
                <div className="stat-icon green">📆</div>
              </div>
              <div className="stat-amount">{formatCurrency(summary.lastMonthExpenses)}</div>
              <div className="stat-change neutral">Previous period</div>
            </div>
          </div>

          {/* Charts */}
          <div className="charts-section">
            <Charts summary={summary} />
          </div>

          {/* Recent Transactions */}
          <div className="recent-section">
            <div className="section-header">
              <h2 className="section-title">Recent Transactions</h2>
              <button className="view-all-btn" onClick={() => navigate("/expenses")}>
                View all →
              </button>
            </div>
            <RecentTransactions transactions={summary.recentTransactions} />
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
