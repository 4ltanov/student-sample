"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  CandlestickChart,
  BarChart3,
  Settings,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

// Sample candlestick data
const priceData = [
  { time: "09:00", price: 43100, high: 43250, low: 43050 },
  { time: "10:00", price: 43180, high: 43300, low: 43100 },
  { time: "11:00", price: 43050, high: 43200, low: 42950 },
  { time: "12:00", price: 43220, high: 43350, low: 43000 },
  { time: "13:00", price: 43150, high: 43280, low: 43080 },
  { time: "14:00", price: 43300, high: 43450, low: 43150 },
  { time: "15:00", price: 43400, high: 43520, low: 43280 },
  { time: "16:00", price: 43256, high: 43480, low: 43200 },
];

const orderBook = {
  bids: [
    { price: 43250, amount: 2.5, total: 108125 },
    { price: 43245, amount: 1.8, total: 77841 },
    { price: 43240, amount: 3.2, total: 138368 },
    { price: 43235, amount: 0.9, total: 38911 },
    { price: 43230, amount: 4.1, total: 177243 },
  ],
  asks: [
    { price: 43260, amount: 1.5, total: 64890 },
    { price: 43265, amount: 2.1, total: 90856 },
    { price: 43270, amount: 0.8, total: 34616 },
    { price: 43275, amount: 3.5, total: 151462 },
    { price: 43280, amount: 1.2, total: 51936 },
  ],
};

const recentTrades = [
  { price: 43256.78, amount: 0.125, time: "14:32:45", type: "buy" },
  { price: 43255.50, amount: 0.080, time: "14:32:42", type: "sell" },
  { price: 43258.20, amount: 0.250, time: "14:32:38", type: "buy" },
  { price: 43254.00, amount: 0.150, time: "14:32:35", type: "sell" },
  { price: 43257.80, amount: 0.500, time: "14:32:30", type: "buy" },
  { price: 43256.00, amount: 0.300, time: "14:32:25", type: "sell" },
  { price: 43259.50, amount: 0.175, time: "14:32:20", type: "buy" },
  { price: 43255.00, amount: 0.420, time: "14:32:15", type: "buy" },
];

export default function TradingPage() {
  const [orderType, setOrderType] = useState<"limit" | "market">("limit");
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [price, setPrice] = useState("43256.78");
  const [amount, setAmount] = useState("");

  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar />
      <div className="ml-0 lg:ml-64">
        <Header />
        <main className="p-4 sm:p-6">
          {/* Trading Pair Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-4 sm:mb-6 gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-500/20 rounded-xl flex items-center justify-center text-xl sm:text-2xl">
                  ₿
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-white">BTC/USD</h1>
                  <p className="text-slate-400 text-xs sm:text-sm">Bitcoin</p>
                </div>
              </div>
              <div className="hidden sm:block h-12 w-px bg-slate-700" />
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-white">$43,256.78</p>
                <div className="flex items-center gap-1 text-emerald-400">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm font-medium">+2.45%</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm overflow-x-auto">
              <div className="text-center px-2 sm:px-4 whitespace-nowrap">
                <p className="text-slate-400">24h High</p>
                <p className="text-white font-medium">$43,520.00</p>
              </div>
              <div className="text-center px-4">
                <p className="text-slate-400">24h Low</p>
                <p className="text-white font-medium">$42,180.00</p>
              </div>
              <div className="text-center px-4">
                <p className="text-slate-400">24h Volume</p>
                <p className="text-white font-medium">$28.5B</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-6">
            {/* Chart Section */}
            <div className="col-span-12 lg:col-span-8">
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <button className="p-2 bg-slate-800 rounded-lg text-emerald-400">
                      <CandlestickChart className="w-5 h-5" />
                    </button>
                    <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400">
                      <BarChart3 className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex gap-1 bg-slate-800/50 p-1 rounded-xl">
                    {["1m", "5m", "15m", "1H", "4H", "1D"].map((tf) => (
                      <button
                        key={tf}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
                          tf === "1H"
                            ? "bg-emerald-500 text-white"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        {tf}
                      </button>
                    ))}
                  </div>
                  <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400">
                    <Settings className="w-5 h-5" />
                  </button>
                </div>
                <div className="h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={priceData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis
                        dataKey="time"
                        stroke="#64748b"
                        fontSize={12}
                        tickLine={false}
                      />
                      <YAxis
                        stroke="#64748b"
                        fontSize={12}
                        tickLine={false}
                        domain={["dataMin - 100", "dataMax + 100"]}
                        tickFormatter={(value) => `$${value.toLocaleString()}`}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#1e293b",
                          border: "1px solid #334155",
                          borderRadius: "12px",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="price"
                        stroke="#10b981"
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Order Form */}
            <div className="col-span-12 lg:col-span-4">
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
                <div className="flex bg-slate-800/50 p-1 rounded-xl mb-6">
                  <button
                    onClick={() => setSide("buy")}
                    className={`flex-1 py-3 rounded-lg font-medium transition-all ${
                      side === "buy"
                        ? "bg-emerald-500 text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Buy
                  </button>
                  <button
                    onClick={() => setSide("sell")}
                    className={`flex-1 py-3 rounded-lg font-medium transition-all ${
                      side === "sell"
                        ? "bg-red-500 text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Sell
                  </button>
                </div>

                <div className="flex gap-2 mb-6">
                  <button
                    onClick={() => setOrderType("limit")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      orderType === "limit"
                        ? "bg-slate-700 text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Limit
                  </button>
                  <button
                    onClick={() => setOrderType("market")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      orderType === "market"
                        ? "bg-slate-700 text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Market
                  </button>
                </div>

                {orderType === "limit" && (
                  <div className="mb-4">
                    <label className="block text-slate-400 text-sm mb-2">
                      Price (USD)
                    </label>
                    <input
                      type="text"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="w-full p-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-emerald-500/50"
                    />
                  </div>
                )}

                <div className="mb-4">
                  <label className="block text-slate-400 text-sm mb-2">
                    Amount (BTC)
                  </label>
                  <input
                    type="text"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full p-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50"
                  />
                  <div className="flex gap-2 mt-2">
                    {["25%", "50%", "75%", "100%"].map((pct) => (
                      <button
                        key={pct}
                        className="flex-1 py-1.5 bg-slate-800/50 hover:bg-slate-700 rounded-lg text-slate-400 text-xs font-medium transition-colors"
                      >
                        {pct}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-slate-800/30 rounded-xl mb-6 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Available</span>
                    <span className="text-white">$25,480.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Total</span>
                    <span className="text-white">
                      ${amount ? (parseFloat(amount) * parseFloat(price)).toFixed(2) : "0.00"}
                    </span>
                  </div>
                </div>

                <button
                  className={`w-full py-4 rounded-xl font-semibold text-white transition-all ${
                    side === "buy"
                      ? "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700"
                      : "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
                  }`}
                >
                  {side === "buy" ? "Buy" : "Sell"} BTC
                </button>
              </div>
            </div>

            {/* Order Book */}
            <div className="col-span-12 lg:col-span-4">
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
                <h2 className="text-lg font-bold text-white mb-4">Order Book</h2>
                <div className="space-y-1 mb-4">
                  <div className="flex text-xs text-slate-400 mb-2">
                    <span className="flex-1">Price (USD)</span>
                    <span className="flex-1 text-right">Amount (BTC)</span>
                    <span className="flex-1 text-right">Total</span>
                  </div>
                  {orderBook.asks.reverse().map((ask, i) => (
                    <div key={i} className="flex text-sm relative">
                      <div
                        className="absolute inset-y-0 right-0 bg-red-500/10"
                        style={{ width: `${(ask.amount / 5) * 100}%` }}
                      />
                      <span className="flex-1 text-red-400 relative">
                        ${ask.price.toLocaleString()}
                      </span>
                      <span className="flex-1 text-right text-white relative">
                        {ask.amount}
                      </span>
                      <span className="flex-1 text-right text-slate-400 relative">
                        ${ask.total.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="py-2 text-center border-y border-slate-700 my-4">
                  <span className="text-lg font-bold text-emerald-400">
                    $43,256.78
                  </span>
                </div>
                <div className="space-y-1">
                  {orderBook.bids.map((bid, i) => (
                    <div key={i} className="flex text-sm relative">
                      <div
                        className="absolute inset-y-0 right-0 bg-emerald-500/10"
                        style={{ width: `${(bid.amount / 5) * 100}%` }}
                      />
                      <span className="flex-1 text-emerald-400 relative">
                        ${bid.price.toLocaleString()}
                      </span>
                      <span className="flex-1 text-right text-white relative">
                        {bid.amount}
                      </span>
                      <span className="flex-1 text-right text-slate-400 relative">
                        ${bid.total.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Trades */}
            <div className="col-span-12 lg:col-span-4">
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
                <h2 className="text-lg font-bold text-white mb-4">Recent Trades</h2>
                <div className="space-y-2">
                  <div className="flex text-xs text-slate-400 mb-2">
                    <span className="flex-1">Price (USD)</span>
                    <span className="flex-1 text-right">Amount (BTC)</span>
                    <span className="flex-1 text-right">Time</span>
                  </div>
                  {recentTrades.map((trade, i) => (
                    <div key={i} className="flex text-sm">
                      <span
                        className={`flex-1 ${
                          trade.type === "buy" ? "text-emerald-400" : "text-red-400"
                        }`}
                      >
                        ${trade.price.toLocaleString()}
                      </span>
                      <span className="flex-1 text-right text-white">
                        {trade.amount}
                      </span>
                      <span className="flex-1 text-right text-slate-400">
                        {trade.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Open Orders */}
            <div className="col-span-12 lg:col-span-4">
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
                <h2 className="text-lg font-bold text-white mb-4">Open Orders</h2>
                <div className="text-center py-8">
                  <p className="text-slate-400">No open orders</p>
                  <p className="text-slate-500 text-sm mt-1">
                    Place an order to see it here
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
