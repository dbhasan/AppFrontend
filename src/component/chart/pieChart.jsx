import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function StockPieChart({
  height = 300,
  capacity = 0,
  used = 0,
  free = 0,
}) {

  // 🔥 Ensure numbers (important)
  const totalCapacity = Number(capacity) || 0;
  const usedValue = Number(used) || 0;
  const freeValue = Number(free) || 0;

  // 🔥 Safety fix (if mismatch happens)
  const calculatedFree =
    totalCapacity > 0
      ? totalCapacity - usedValue
      : freeValue;

  const data = [
    { name: "Booked", value: usedValue },
    { name: "Available", value: calculatedFree },
  ];

  const COLORS = ["#ef4444", "#10b981"]; // Red (Booked), Green (Available)

  return (
    <div className="p-4 bg-white rounded-2xl shadow-sm">
      <h3 className="text-lg font-semibold mb-3">
        Stock Capacity ({totalCapacity} Bags)
      </h3>

      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            cx="50%"
            cy="50%"
            outerRadius={100}
            labelLine={false}
            label={({ name, percent }) =>
              totalCapacity > 0
                ? `${name}: ${(percent * 100).toFixed(0)}%`
                : ""
            }
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip formatter={(value) => `${value} Bags`} />
          <Legend verticalAlign="bottom" />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
