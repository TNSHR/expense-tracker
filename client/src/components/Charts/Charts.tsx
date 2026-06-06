import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { ExpenseSummary, CATEGORY_COLORS } from "../../types";
import { getMonthName, formatCurrency } from "../../utils/formatters";
import "./Charts.css";

interface Props {
  summary: ExpenseSummary;
}

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p style={{ fontWeight: 600 }}>{label}</p>
        <p style={{ color: "#3b82f6" }}>{formatCurrency(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

const Charts: React.FC<Props> = ({ summary }) => {
  // Prepare monthly bar chart data
  const barData = summary.monthlyTrend.map((item) => ({
    name: getMonthName(item._id.month),
    amount: item.total,
  }));

  // Prepare pie chart data
  const pieData = summary.byCategory.map((item) => ({
    name: item._id,
    value: item.total,
    color: CATEGORY_COLORS[item._id] || "#6b7280",
  }));

  return (
    <>
      {/* Monthly Bar Chart */}
      <div className="chart-wrapper">
        <h3 className="chart-title">Monthly Spending (Last 6 Months)</h3>
        {barData.length === 0 ? (
          <div className="no-data">No data available yet</div>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData} margin={{ top: 0, right: 10, left: 0, bottom: 0 }}>
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#94a3b8", fontSize: 12 }}
              />
              <YAxis hide />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(59,130,246,0.05)" }} />
              <Bar dataKey="amount" fill="#3b82f6" radius={[6, 6, 0, 0]} maxBarSize={48} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Category Pie Chart */}
      <div className="chart-wrapper">
        <h3 className="chart-title">Spending by Category</h3>
        {pieData.length === 0 ? (
          <div className="no-data">No data available yet</div>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => formatCurrency(value)}
                contentStyle={{
                  background: "var(--bg-secondary)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "8px",
                  color: "var(--text-primary)",
                  fontSize: "0.85rem",
                }}
              />
              <Legend
                iconType="circle"
                iconSize={8}
                formatter={(value) => (
                  <span style={{ color: "var(--text-secondary)", fontSize: "0.8rem" }}>
                    {value}
                  </span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </>
  );
};

export default Charts;
