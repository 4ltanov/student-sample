"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { TrendingUp, TrendingDown, MoreHorizontal } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

const portfolioData = [
  { name: "Bitcoin", symbol: "BTC", value: 35, amount: 0.68, price: 43256.78, total: 29414.61, change: 2.45, color: "#f7931a" },
  { name: "Ethereum", symbol: "ETH", value: 25, amount: 8.95, price: 2345.67, total: 20993.75, change: -1.23, color: "#627eea" },
  { name: "Apple Inc.", symbol: "AAPL", value: 15, amount: 70, price: 178.45, total: 12491.50, change: 0.89, color: "#555555" },
  { name: "Solana", symbol: "SOL", value: 10, amount: 85, price: 98.45, total: 8368.25, change: 5.67, color: "#9945ff" },
  { name: "Tesla Inc.", symbol: "TSLA", value: 8, amount: 27, price: 245.89, total: 6639.03, change: -2.34, color: "#cc0000" },
  { name: "Google", symbol: "GOOGL", value: 7, amount: 41, price: 142.32, total: 5835.12, change: 1.56, color: "#4285f4" },
];

const performanceHistory = [
  { month: "Jan", value: 65000 },
  { month: "Feb", value: 68500 },
  { month: "Mar", value: 72000 },
  { month: "Apr", value: 69500 },
  { month: "May", value: 75000 },
  { month: "Jun", value: 78500 },
  { month: "Jul", value: 74000 },
  { month: "Aug", value: 79500 },
  { month: "Sep", value: 82000 },
  { month: "Oct", value: 80500 },
  { month: "Nov", value: 84000 },
  { month: "Dec", value: 84245 },
];

export default function PortfolioPage() {
  const totalValue = portfolioData.reduce((sum, item) => sum + item.total, 0);

  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar />
      <div className="ml-0 lg:ml-64">
        <Header />
        <main className="p-4 sm:p-6 space-y-4 sm:space-y-6">
          {/* Portfolio Overview */}
          <div className="grid grid-cols-12 gap-4 sm:gap-6">
            {/* Portfolio Value Card */}
            <div className="col-span-12 lg:col-span-8">
              <div className="bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 rounded-xl sm:rounded-2xl p-4 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <p className="text-slate-400 text-sm sm:text-lg">Total Portfolio Value</p>
                    <p className="text-3xl sm:text-5xl font-bold text-white mt-1 sm:mt-2">
                      ${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </p>
                    <div className="flex items-center gap-2 mt-2 sm:mt-4 flex-wrap">
                      <div className="flex items-center gap-1 px-2 sm:px-3 py-1 bg-emerald-500/20 rounded-full">
                        <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-400" />
                        <span className="text-emerald-400 font-medium text-sm sm:text-base">+$12,628.00</span>
                      </div>
                      <span className="text-slate-400 text-xs sm:text-base">+17.6% all time</span>
                    </div>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-slate-400 text-sm">24h Change</p>
                    <p className="text-xl sm:text-2xl font-bold text-emerald-400 mt-1">+$1,245.32</p>
                    <p className="text-emerald-400 text-sm">+1.5%</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Allocation Chart */}
            <div className="col-span-12 lg:col-span-4">
              <div className="bg-slate-900/50 border border-slate-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 h-full">
                <h2 className="text-base sm:text-lg font-bold text-white mb-4">Allocation</h2>
                <div className="h-40 sm:h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={portfolioData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {portfolioData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#1e293b",
                          border: "1px solid #334155",
                          borderRadius: "8px",
                        }}
                        formatter={(value) => [`${value}%`, ""]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

          {/* Holdings Table */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-800">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white">Your Holdings</h2>
                  <p className="text-slate-400 text-sm mt-1">{portfolioData.length} assets</p>
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-sm font-medium transition-colors">
                    + Add Asset
                  </button>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-800">
                    <th className="text-left text-slate-400 text-sm font-medium px-6 py-4">Asset</th>
                    <th className="text-right text-slate-400 text-sm font-medium px-6 py-4">Price</th>
                    <th className="text-right text-slate-400 text-sm font-medium px-6 py-4">24h Change</th>
                    <th className="text-right text-slate-400 text-sm font-medium px-6 py-4">Holdings</th>
                    <th className="text-right text-slate-400 text-sm font-medium px-6 py-4">Value</th>
                    <th className="text-right text-slate-400 text-sm font-medium px-6 py-4">Allocation</th>
                    <th className="text-center text-slate-400 text-sm font-medium px-6 py-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {portfolioData.map((asset) => (
                    <tr
                      key={asset.symbol}
                      className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm"
                            style={{ backgroundColor: asset.color + "33" }}
                          >
                            {asset.symbol.slice(0, 2)}
                          </div>
                          <div>
                            <p className="font-semibold text-white">{asset.name}</p>
                            <p className="text-sm text-slate-400">{asset.symbol}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="font-semibold text-white">
                          ${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          {asset.change >= 0 ? (
                            <TrendingUp className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <TrendingDown className="w-4 h-4 text-red-400" />
                          )}
                          <span
                            className={`font-semibold ${asset.change >= 0 ? "text-emerald-400" : "text-red-400"}`}
                          >
                            {asset.change >= 0 ? "+" : ""}{asset.change}%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right text-white">
                        {asset.amount} {asset.symbol}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="font-semibold text-white">
                          ${asset.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-16 h-2 bg-slate-700 rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${asset.value}%`, backgroundColor: asset.color }}
                            />
                          </div>
                          <span className="text-white font-medium w-12">{asset.value}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button className="px-3 py-1.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded-lg text-sm font-medium transition-colors">
                            Buy
                          </button>
                          <button className="px-3 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg text-sm font-medium transition-colors">
                            Sell
                          </button>
                          <button className="p-1.5 hover:bg-slate-700 rounded-lg text-slate-400 transition-colors">
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Performance Summary */}
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-4">
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
                <h2 className="text-lg font-bold text-white mb-4">Performance Summary</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Total Invested</span>
                    <span className="text-white font-semibold">$71,617.26</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Current Value</span>
                    <span className="text-white font-semibold">
                      ${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="h-px bg-slate-700" />
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Total Return</span>
                    <span className="text-emerald-400 font-semibold">+$12,628.00</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Return %</span>
                    <span className="text-emerald-400 font-semibold">+17.63%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-4">
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
                <h2 className="text-lg font-bold text-white mb-4">Top Performers</h2>
                <div className="space-y-3">
                  {portfolioData
                    .sort((a, b) => b.change - a.change)
                    .slice(0, 3)
                    .map((asset) => (
                      <div key={asset.symbol} className="flex items-center justify-between p-3 bg-slate-800/30 rounded-xl">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-xs"
                            style={{ backgroundColor: asset.color + "33" }}
                          >
                            {asset.symbol.slice(0, 2)}
                          </div>
                          <span className="text-white font-medium">{asset.symbol}</span>
                        </div>
                        <span className="text-emerald-400 font-semibold">+{asset.change}%</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-4">
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
                <h2 className="text-lg font-bold text-white mb-4">Worst Performers</h2>
                <div className="space-y-3">
                  {portfolioData
                    .filter((a) => a.change < 0)
                    .sort((a, b) => a.change - b.change)
                    .slice(0, 3)
                    .map((asset) => (
                      <div key={asset.symbol} className="flex items-center justify-between p-3 bg-slate-800/30 rounded-xl">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-xs"
                            style={{ backgroundColor: asset.color + "33" }}
                          >
                            {asset.symbol.slice(0, 2)}
                          </div>
                          <span className="text-white font-medium">{asset.symbol}</span>
                        </div>
                        <span className="text-red-400 font-semibold">{asset.change}%</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
