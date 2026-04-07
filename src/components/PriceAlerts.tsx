"use client";

import { AlertTriangle, TrendingUp, TrendingDown, Bell } from "lucide-react";

interface Alert {
  id: string;
  type: "price_up" | "price_down" | "news" | "warning";
  message: string;
  asset?: string;
  time: string;
}

const alerts: Alert[] = [
  {
    id: "1",
    type: "price_up",
    message: "BTC reached your target price of $43,000",
    asset: "BTC",
    time: "Just now",
  },
  {
    id: "2",
    type: "warning",
    message: "Your SOL position is down 5% today",
    asset: "SOL",
    time: "10 min ago",
  },
  {
    id: "3",
    type: "news",
    message: "Breaking news affecting AAPL stock",
    asset: "AAPL",
    time: "30 min ago",
  },
];

const alertIcons = {
  price_up: <TrendingUp className="w-4 h-4" />,
  price_down: <TrendingDown className="w-4 h-4" />,
  news: <Bell className="w-4 h-4" />,
  warning: <AlertTriangle className="w-4 h-4" />,
};

const alertColors = {
  price_up: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  price_down: "bg-red-500/20 text-red-400 border-red-500/30",
  news: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  warning: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
};

export default function PriceAlerts() {
  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl sm:rounded-2xl p-4 sm:p-6">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-white">Price Alerts</h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">Active notifications</p>
        </div>
        <button className="px-3 sm:px-4 py-1.5 sm:py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium transition-colors">
          + Add Alert
        </button>
      </div>

      <div className="space-y-2 sm:space-y-3">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`p-3 sm:p-4 rounded-xl border ${alertColors[alert.type]} flex items-center gap-2 sm:gap-3`}
          >
            <div className="flex-shrink-0">{alertIcons[alert.type]}</div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs sm:text-sm font-medium truncate">
                {alert.message}
              </p>
              <p className="text-slate-500 text-xs mt-0.5">{alert.time}</p>
            </div>
            <button className="text-slate-500 hover:text-white text-xs transition-colors hidden sm:block">
              Dismiss
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
