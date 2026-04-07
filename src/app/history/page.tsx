"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  ArrowDownLeft,
  RefreshCw,
  Search,
  Filter,
  Download,
  Calendar,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

interface Transaction {
  id: string;
  type: "buy" | "sell" | "deposit" | "withdraw" | "transfer";
  asset: string;
  symbol: string;
  amount: number;
  price?: number;
  total: number;
  fee: number;
  date: string;
  time: string;
  status: "completed" | "pending" | "failed";
}

const transactions: Transaction[] = [
  { id: "TXN001", type: "buy", asset: "Bitcoin", symbol: "BTC", amount: 0.125, price: 43256.78, total: 5407.1, fee: 5.4, date: "Feb 23, 2026", time: "14:32:45", status: "completed" },
  { id: "TXN002", type: "sell", asset: "Ethereum", symbol: "ETH", amount: 2.5, price: 2345.67, total: 5864.18, fee: 5.86, date: "Feb 23, 2026", time: "12:15:20", status: "completed" },
  { id: "TXN003", type: "deposit", asset: "USD", symbol: "USD", amount: 5000, total: 5000, fee: 0, date: "Feb 22, 2026", time: "10:00:00", status: "completed" },
  { id: "TXN004", type: "buy", asset: "Solana", symbol: "SOL", amount: 50, price: 98.45, total: 4922.5, fee: 4.92, date: "Feb 22, 2026", time: "09:45:30", status: "completed" },
  { id: "TXN005", type: "transfer", asset: "Bitcoin", symbol: "BTC", amount: 0.05, total: 2162.84, fee: 2.16, date: "Feb 21, 2026", time: "16:20:00", status: "pending" },
  { id: "TXN006", type: "sell", asset: "Tesla Inc.", symbol: "TSLA", amount: 10, price: 245.89, total: 2458.9, fee: 2.46, date: "Feb 21, 2026", time: "14:30:15", status: "completed" },
  { id: "TXN007", type: "buy", asset: "Apple Inc.", symbol: "AAPL", amount: 25, price: 178.45, total: 4461.25, fee: 4.46, date: "Feb 20, 2026", time: "11:15:00", status: "completed" },
  { id: "TXN008", type: "withdraw", asset: "USD", symbol: "USD", amount: 2000, total: 2000, fee: 10, date: "Feb 20, 2026", time: "09:00:00", status: "completed" },
  { id: "TXN009", type: "buy", asset: "Ethereum", symbol: "ETH", amount: 3.0, price: 2320.5, total: 6961.5, fee: 6.96, date: "Feb 19, 2026", time: "15:45:30", status: "completed" },
  { id: "TXN010", type: "sell", asset: "Solana", symbol: "SOL", amount: 30, price: 95.2, total: 2856.0, fee: 2.86, date: "Feb 19, 2026", time: "10:20:00", status: "failed" },
];

const typeIcons = {
  buy: <ArrowDownLeft className="w-4 h-4" />,
  sell: <ArrowUpRight className="w-4 h-4" />,
  deposit: <ArrowDownLeft className="w-4 h-4" />,
  withdraw: <ArrowUpRight className="w-4 h-4" />,
  transfer: <RefreshCw className="w-4 h-4" />,
};

const typeColors = {
  buy: "bg-emerald-500/20 text-emerald-400",
  sell: "bg-red-500/20 text-red-400",
  deposit: "bg-blue-500/20 text-blue-400",
  withdraw: "bg-orange-500/20 text-orange-400",
  transfer: "bg-purple-500/20 text-purple-400",
};

const statusColors = {
  completed: "bg-emerald-500/20 text-emerald-400",
  pending: "bg-yellow-500/20 text-yellow-400",
  failed: "bg-red-500/20 text-red-400",
};

export default function HistoryPage() {
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTransactions = transactions.filter((tx) => {
    const matchesFilter = filter === "all" || tx.type === filter;
    const matchesSearch =
      tx.asset.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const totalVolume = transactions.reduce((sum, tx) => sum + tx.total, 0);
  const totalFees = transactions.reduce((sum, tx) => sum + tx.fee, 0);

  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar />
      <div className="ml-0 lg:ml-64">
        <Header />
        <main className="p-4 sm:p-6 space-y-4 sm:space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <p className="text-slate-400 text-xs sm:text-sm">Total Transactions</p>
              <p className="text-xl sm:text-3xl font-bold text-white mt-1">{transactions.length}</p>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <p className="text-slate-400 text-xs sm:text-sm">Total Volume</p>
              <p className="text-xl sm:text-3xl font-bold text-white mt-1">
                ${totalVolume.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <p className="text-slate-400 text-xs sm:text-sm">Total Fees Paid</p>
              <p className="text-3xl font-bold text-white mt-1">
                ${totalFees.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
              <p className="text-slate-400 text-sm">Success Rate</p>
              <p className="text-3xl font-bold text-emerald-400 mt-1">
                {((transactions.filter((t) => t.status === "completed").length / transactions.length) * 100).toFixed(0)}%
              </p>
            </div>
          </div>

          {/* Filters and Search */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search transactions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-12 pr-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50 w-64"
                  />
                </div>
                <div className="flex bg-slate-800/50 p-1 rounded-xl">
                  {["all", "buy", "sell", "deposit", "withdraw"].map((type) => (
                    <button
                      key={type}
                      onClick={() => setFilter(type)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                        filter === type
                          ? "bg-emerald-500 text-white"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-sm font-medium transition-colors">
                  <Calendar className="w-4 h-4" />
                  Date Range
                </button>
                <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-sm font-medium transition-colors">
                  <Filter className="w-4 h-4" />
                  More Filters
                </button>
                <button className="flex items-center gap-2 px-4 py-2.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded-xl text-sm font-medium transition-colors">
                  <Download className="w-4 h-4" />
                  Export
                </button>
              </div>
            </div>

            {/* Transactions Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-800">
                    <th className="text-left text-slate-400 text-sm font-medium px-4 py-3">Type</th>
                    <th className="text-left text-slate-400 text-sm font-medium px-4 py-3">Asset</th>
                    <th className="text-right text-slate-400 text-sm font-medium px-4 py-3">Amount</th>
                    <th className="text-right text-slate-400 text-sm font-medium px-4 py-3">Price</th>
                    <th className="text-right text-slate-400 text-sm font-medium px-4 py-3">Total</th>
                    <th className="text-right text-slate-400 text-sm font-medium px-4 py-3">Fee</th>
                    <th className="text-left text-slate-400 text-sm font-medium px-4 py-3">Date</th>
                    <th className="text-center text-slate-400 text-sm font-medium px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.map((tx) => (
                    <tr
                      key={tx.id}
                      className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors"
                    >
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${typeColors[tx.type]}`}>
                            {typeIcons[tx.type]}
                          </div>
                          <span className="font-medium text-white capitalize">{tx.type}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div>
                          <p className="font-medium text-white">{tx.symbol}</p>
                          <p className="text-sm text-slate-400">{tx.asset}</p>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <span className="text-white font-medium">
                          {tx.amount} {tx.symbol}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <span className="text-slate-300">
                          {tx.price ? `$${tx.price.toLocaleString()}` : "-"}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <span
                          className={`font-semibold ${
                            tx.type === "buy" || tx.type === "withdraw"
                              ? "text-red-400"
                              : "text-emerald-400"
                          }`}
                        >
                          {tx.type === "buy" || tx.type === "withdraw" ? "-" : "+"}$
                          {tx.total.toLocaleString()}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right text-slate-400">
                        ${tx.fee.toFixed(2)}
                      </td>
                      <td className="px-4 py-4">
                        <div>
                          <p className="text-white text-sm">{tx.date}</p>
                          <p className="text-slate-500 text-xs">{tx.time}</p>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span
                          className={`px-2.5 py-1 rounded-lg text-xs font-medium ${statusColors[tx.status]}`}
                        >
                          {tx.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-6 pt-6 border-t border-slate-800">
              <p className="text-slate-400 text-sm">
                Showing {filteredTransactions.length} of {transactions.length} transactions
              </p>
              <div className="flex items-center gap-2">
                <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-sm font-medium transition-colors">
                  Previous
                </button>
                <button className="px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm font-medium">
                  1
                </button>
                <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-sm font-medium transition-colors">
                  2
                </button>
                <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-sm font-medium transition-colors">
                  3
                </button>
                <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-sm font-medium transition-colors">
                  Next
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
