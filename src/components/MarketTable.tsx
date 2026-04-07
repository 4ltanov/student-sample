"use client";

import { TrendingUp, TrendingDown, Star } from "lucide-react";

interface Asset {
  symbol: string;
  name: string;
  price: string;
  change: number;
  volume: string;
  marketCap: string;
  icon: string;
  isFavorite?: boolean;
}

const assets: Asset[] = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    price: "$43,256.78",
    change: 2.45,
    volume: "$28.5B",
    marketCap: "$845.2B",
    icon: "₿",
    isFavorite: true,
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    price: "$2,345.67",
    change: -1.23,
    volume: "$15.2B",
    marketCap: "$281.5B",
    icon: "Ξ",
    isFavorite: true,
  },
  {
    symbol: "AAPL",
    name: "Apple Inc.",
    price: "$178.45",
    change: 0.89,
    volume: "$4.5B",
    marketCap: "$2.8T",
    icon: "🍎",
  },
  {
    symbol: "GOOGL",
    name: "Alphabet Inc.",
    price: "$142.32",
    change: 1.56,
    volume: "$2.1B",
    marketCap: "$1.8T",
    icon: "🔍",
  },
  {
    symbol: "TSLA",
    name: "Tesla Inc.",
    price: "$245.89",
    change: -2.34,
    volume: "$8.7B",
    marketCap: "$780.5B",
    icon: "⚡",
  },
  {
    symbol: "SOL",
    name: "Solana",
    price: "$98.45",
    change: 5.67,
    volume: "$2.8B",
    marketCap: "$42.5B",
    icon: "◎",
    isFavorite: true,
  },
];

export default function MarketTable() {
  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl sm:rounded-2xl overflow-hidden">
      <div className="p-4 sm:p-6 border-b border-slate-800">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white">Market Overview</h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              Top performing assets today
            </p>
          </div>
          <button className="px-3 sm:px-4 py-1.5 sm:py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium transition-colors">
            View All
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="border-b border-slate-800">
              <th className="text-left text-slate-400 text-xs sm:text-sm font-medium px-4 sm:px-6 py-3 sm:py-4">
                Asset
              </th>
              <th className="text-right text-slate-400 text-xs sm:text-sm font-medium px-4 sm:px-6 py-3 sm:py-4">
                Price
              </th>
              <th className="text-right text-slate-400 text-sm font-medium px-6 py-4">
                24h Change
              </th>
              <th className="text-right text-slate-400 text-sm font-medium px-6 py-4">
                Volume
              </th>
              <th className="text-right text-slate-400 text-sm font-medium px-6 py-4">
                Market Cap
              </th>
              <th className="text-center text-slate-400 text-sm font-medium px-6 py-4">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {assets.map((asset) => (
              <tr
                key={asset.symbol}
                className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <button className="text-slate-500 hover:text-yellow-400 transition-colors">
                      <Star
                        className={`w-4 h-4 ${asset.isFavorite ? "fill-yellow-400 text-yellow-400" : ""}`}
                      />
                    </button>
                    <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-lg">
                      {asset.icon}
                    </div>
                    <div>
                      <p className="font-semibold text-white">{asset.symbol}</p>
                      <p className="text-sm text-slate-400">{asset.name}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="font-semibold text-white">{asset.price}</span>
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
                      {asset.change >= 0 ? "+" : ""}
                      {asset.change}%
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right text-slate-300">
                  {asset.volume}
                </td>
                <td className="px-6 py-4 text-right text-slate-300">
                  {asset.marketCap}
                </td>
                <td className="px-6 py-4 text-center">
                  <button className="px-4 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded-lg text-sm font-medium transition-colors">
                    Trade
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
