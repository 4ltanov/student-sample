"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  { name: "Bitcoin", value: 35, color: "#f7931a" },
  { name: "Ethereum", value: 25, color: "#627eea" },
  { name: "Stocks", value: 20, color: "#10b981" },
  { name: "Solana", value: 10, color: "#9945ff" },
  { name: "Bonds", value: 5, color: "#06b6d4" },
  { name: "Cash", value: 5, color: "#64748b" },
];

export default function AssetAllocation() {
  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl sm:rounded-2xl p-4 sm:p-6">
      <div className="mb-4 sm:mb-6">
        <h2 className="text-lg sm:text-xl font-bold text-white">Asset Allocation</h2>
        <p className="text-slate-400 text-xs sm:text-sm mt-1">Portfolio distribution</p>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
        <div className="w-40 h-40 sm:w-48 sm:h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={65}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                  color: "#fff",
                }}
                formatter={(value) => [`${value}%`, ""]}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex-1 w-full grid grid-cols-2 sm:grid-cols-1 gap-2 sm:space-y-3 sm:gap-0">
          {data.map((item) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-slate-300 text-xs sm:text-sm">{item.name}</span>
              </div>
              <span className="text-white font-semibold text-xs sm:text-sm">
                {item.value}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
