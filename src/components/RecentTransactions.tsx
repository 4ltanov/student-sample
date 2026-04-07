"use client";

import { ArrowUpRight, ArrowDownLeft } from "lucide-react";

interface Transaction {
  id: string;
  type: "buy" | "sell";
  asset: string;
  symbol: string;
  amount: string;
  price: string;
  total: string;
  time: string;
  status: "completed" | "pending" | "failed";
}

const transactions: Transaction[] = [
  {
    id: "1",
    type: "buy",
    asset: "Bitcoin",
    symbol: "BTC",
    amount: "0.125",
    price: "$43,256.78",
    total: "$5,407.10",
    time: "2 min ago",
    status: "completed",
  },
  {
    id: "2",
    type: "sell",
    asset: "Ethereum",
    symbol: "ETH",
    amount: "2.5",
    price: "$2,345.67",
    total: "$5,864.18",
    time: "15 min ago",
    status: "completed",
  },
  {
    id: "3",
    type: "buy",
    asset: "Solana",
    symbol: "SOL",
    amount: "50",
    price: "$98.45",
    total: "$4,922.50",
    time: "1 hour ago",
    status: "pending",
  },
  {
    id: "4",
    type: "buy",
    asset: "Apple Inc.",
    symbol: "AAPL",
    amount: "25",
    price: "$178.45",
    total: "$4,461.25",
    time: "3 hours ago",
    status: "completed",
  },
  {
    id: "5",
    type: "sell",
    asset: "Tesla Inc.",
    symbol: "TSLA",
    amount: "10",
    price: "$245.89",
    total: "$2,458.90",
    time: "5 hours ago",
    status: "completed",
  },
];

const statusColors = {
  completed: "bg-emerald-500/20 text-emerald-400",
  pending: "bg-yellow-500/20 text-yellow-400",
  failed: "bg-red-500/20 text-red-400",
};

export default function RecentTransactions() {
  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl sm:rounded-2xl p-4 sm:p-6">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-white">Recent Transactions</h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">Your latest activity</p>
        </div>
        <button className="text-emerald-400 hover:text-emerald-300 text-xs sm:text-sm font-medium transition-colors">
          View All →
        </button>
      </div>

      <div className="space-y-3 sm:space-y-4">
        {transactions.map((tx) => (
          <div
            key={tx.id}
            className="flex items-center justify-between p-3 sm:p-4 bg-slate-800/30 rounded-xl hover:bg-slate-800/50 transition-colors"
          >
            <div className="flex items-center gap-2 sm:gap-4">
              <div
                className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center ${
                  tx.type === "buy"
                    ? "bg-emerald-500/20 text-emerald-400"
                    : "bg-red-500/20 text-red-400"
                }`}
              >
                {tx.type === "buy" ? (
                  <ArrowDownLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                ) : (
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-1 sm:gap-2 flex-wrap">
                  <p className="font-semibold text-white text-sm sm:text-base">
                    {tx.type === "buy" ? "Buy" : "Sell"} {tx.symbol}
                  </p>
                  <span
                    className={`px-1.5 sm:px-2 py-0.5 rounded text-xs font-medium ${statusColors[tx.status]}`}
                  >
                    {tx.status}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-400">
                  {tx.amount} {tx.symbol} @ {tx.price}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p
                className={`font-semibold text-sm sm:text-base ${tx.type === "buy" ? "text-emerald-400" : "text-red-400"}`}
              >
                {tx.type === "buy" ? "-" : "+"}
                {tx.total}
              </p>
              <p className="text-xs sm:text-sm text-slate-500">{tx.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
