"use client";

import { useState } from "react";
import { ArrowRightLeft, TrendingUp, TrendingDown } from "lucide-react";

export default function QuickTrade() {
  const [orderType, setOrderType] = useState<"buy" | "sell">("buy");
  const [amount, setAmount] = useState("");
  const [selectedAsset, setSelectedAsset] = useState("BTC");

  const assets = [
    { symbol: "BTC", name: "Bitcoin", price: 43256.78 },
    { symbol: "ETH", name: "Ethereum", price: 2345.67 },
    { symbol: "SOL", name: "Solana", price: 98.45 },
    { symbol: "AAPL", name: "Apple", price: 178.45 },
  ];

  const currentAsset = assets.find((a) => a.symbol === selectedAsset);
  const total = amount ? (parseFloat(amount) * (currentAsset?.price || 0)).toFixed(2) : "0.00";

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl sm:rounded-2xl p-4 sm:p-6">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-white">Quick Trade</h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">Execute instant orders</p>
        </div>
        <ArrowRightLeft className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />
      </div>

      {/* Order Type Toggle */}
      <div className="flex bg-slate-800/50 p-1 rounded-xl mb-4 sm:mb-6">
        <button
          onClick={() => setOrderType("buy")}
          className={`flex-1 py-2.5 sm:py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-all text-sm sm:text-base ${
            orderType === "buy"
              ? "bg-emerald-500 text-white"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          Buy
        </button>
        <button
          onClick={() => setOrderType("sell")}
          className={`flex-1 py-2.5 sm:py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-all text-sm sm:text-base ${
            orderType === "sell"
              ? "bg-red-500 text-white"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <TrendingDown className="w-4 h-4" />
          Sell
        </button>
      </div>

      {/* Asset Selector */}
      <div className="mb-4">
        <label className="block text-slate-400 text-sm mb-2">Select Asset</label>
        <select
          value={selectedAsset}
          onChange={(e) => setSelectedAsset(e.target.value)}
          className="w-full p-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-emerald-500/50"
        >
          {assets.map((asset) => (
            <option key={asset.symbol} value={asset.symbol}>
              {asset.symbol} - {asset.name}
            </option>
          ))}
        </select>
      </div>

      {/* Amount Input */}
      <div className="mb-4">
        <label className="block text-slate-400 text-sm mb-2">Amount</label>
        <div className="relative">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full p-3 pr-16 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">
            {selectedAsset}
          </span>
        </div>
      </div>

      {/* Price Info */}
      <div className="p-3 sm:p-4 bg-slate-800/30 rounded-xl mb-4 sm:mb-6 space-y-2 sm:space-y-3">
        <div className="flex items-center justify-between text-xs sm:text-sm">
          <span className="text-slate-400">Price</span>
          <span className="text-white font-medium">
            ${currentAsset?.price.toLocaleString()}
          </span>
        </div>
        <div className="flex items-center justify-between text-xs sm:text-sm">
          <span className="text-slate-400">Fee (0.1%)</span>
          <span className="text-white font-medium">
            ${(parseFloat(total) * 0.001).toFixed(2)}
          </span>
        </div>
        <div className="h-px bg-slate-700" />
        <div className="flex items-center justify-between">
          <span className="text-slate-400 text-xs sm:text-sm">Total</span>
          <span className="text-lg sm:text-xl font-bold text-white">${total}</span>
        </div>
      </div>

      {/* Submit Button */}
      <button
        className={`w-full py-3 sm:py-4 rounded-xl font-semibold text-white text-sm sm:text-base transition-all ${
          orderType === "buy"
            ? "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700"
            : "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
        }`}
      >
        {orderType === "buy" ? "Buy" : "Sell"} {selectedAsset}
      </button>
    </div>
  );
}
