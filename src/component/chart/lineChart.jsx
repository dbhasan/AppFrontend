import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

export default function StockLineChart({ height = 320, data = [] }) {
  // If no data is passed, generate last 6 months with sample data
  const chartData = data.length
    ? data
    : (() => {
        const months = [];
        const now = new Date();
        for (let i = 5; i >= 0; i--) {
          const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
          months.push(
            d.toLocaleString("default", { month: "short", year: "2-digit" })
          );
        }

        return [
          { month: months[0], stockIn: 600, stockOut: 400 },
          { month: months[1], stockIn: 900, stockOut: 700 },
          { month: months[2], stockIn: 500, stockOut: 800 },
          { month: months[3], stockIn: 1100, stockOut: 600 },
          { month: months[4], stockIn: 1400, stockOut: 900 },
          { month: months[5], stockIn: 1000, stockOut: 1200 },
        ];
      })();

  return (
    <div className="p-4 bg-white rounded-2xl shadow-sm">
      <h3 className="text-lg font-semibold mb-3">
        Stock In / Stock Out - Last 6 Months
      </h3>

      <ResponsiveContainer width="100%" height={height}>
        <LineChart
          data={chartData}
          margin={{ top: 12, right: 24, left: 0, bottom: 6 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} domain={[0, "dataMax + 200"]} />
          <Tooltip
            formatter={(value) => [`${value} Bags`, ""]}
            wrapperStyle={{ borderRadius: 8 }}
            contentStyle={{ padding: 8 }}
          />
          <Legend verticalAlign="top" height={36} />

          {/* Stock In */}
          <Line
            type="monotone"
            dataKey="stockIn"
            name="Stock In"
            stroke="#f59e0b"
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />

          {/* Stock Out */}
          <Line
            type="monotone"
            dataKey="stockOut"
            name="Stock Out"
            stroke="#10b981"
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
