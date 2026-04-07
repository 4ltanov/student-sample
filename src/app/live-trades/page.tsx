"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import {
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  BarChart3,
  TrendingUp,
  Clock,
} from "lucide-react";

const cryptoPairs = ["BTC/USDT", "ETH/USDT", "SOL/USDT", "BNB/USDT", "XRP/USDT"];
const cryptoIcons: Record<string, string> = {
  "BTC/USDT": "btc",
  "ETH/USDT": "eth",
  "SOL/USDT": "sol",
  "BNB/USDT": "bnb",
  "XRP/USDT": "xrp",
};

function randomPrice(pair: string) {
  const basePrices: Record<string, number> = {
    "BTC/USDT": 68000,
    "ETH/USDT": 2080,
    "SOL/USDT": 165,
    "BNB/USDT": 597,
    "XRP/USDT": 0.62,
  };
  const base = basePrices[pair] || 100;
  return base + (Math.random() - 0.5) * base * 0.01;
}

function randomPnl() {
  return (Math.random() * 8 - 2).toFixed(2);
}

function formatTime() {
  return new Date().toLocaleTimeString("en-US", { hour12: true });
}

interface Trade {
  id: number;
  pair: string;
  side: "BUY" | "SELL";
  entry: string;
  pnl: string;
  time: string;
}

function generateTrade(id: number): Trade {
  const pair = cryptoPairs[Math.floor(Math.random() * cryptoPairs.length)];
  const side = Math.random() > 0.45 ? "BUY" : "SELL";
  const price = randomPrice(pair);
  const pnl = randomPnl();
  return {
    id,
    pair,
    side,
    entry: pair.includes("XRP") ? `$${price.toFixed(6)}` : `$${price.toFixed(2)}`,
    pnl: `${parseFloat(pnl) >= 0 ? "+" : ""}${pnl}%`,
    time: formatTime(),
  };
}

const signalData = [
  { symbol: "BTC", strength: 86, icon: "btc" },
  { symbol: "ETH", strength: 68, icon: "eth" },
  { symbol: "SOL", strength: 89, icon: "sol" },
  { symbol: "BNB", strength: 59, icon: "bnb" },
  { symbol: "XRP", strength: 45, icon: "xrp" },
];

export default function LiveTradesPage() {
  const [trades, setTrades] = useState<Trade[]>(() =>
    Array.from({ length: 15 }, (_, i) => generateTrade(i))
  );
  const [tradeCount, setTradeCount] = useState(1254);

  useEffect(() => {
    const interval = setInterval(() => {
      setTrades((prev) => {
        const newTrade = generateTrade(Date.now());
        return [newTrade, ...prev.slice(0, 19)];
      });
      setTradeCount((c) => c + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const buyPct = 65;
  const holdPct = 14;
  const sellPct = 21;

  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar />
      <div className="lg:ml-64">
        <Header />
        <main className="p-4 md:p-6 space-y-6">
          {/* Page Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-sm mb-2">
                <Activity className="w-3 h-3 animate-pulse" />
                LIVE
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">
                Live AI Executions
              </h1>
              <p className="text-slate-400 mt-1">
                Real-time trades executed by our neural trading engine
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-2 text-center">
                <p className="text-2xl font-bold text-emerald-400">{tradeCount.toLocaleString()}</p>
                <p className="text-xs text-slate-500">Executions Today</p>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-2 text-center">
                <p className="text-2xl font-bold text-cyan-400">98.4%</p>
                <p className="text-xs text-slate-500">Win Rate</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Trades Table */}
            <div className="xl:col-span-2 bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="p-4 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-emerald-400" />
                  <h2 className="text-lg font-bold text-white">Live Trade Feed</h2>
                </div>
                <div className="flex items-center gap-1 text-xs text-emerald-400">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  Streaming
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-xs text-slate-500 border-b border-slate-800">
                      <th className="py-3 px-4 text-left">PAIR</th>
                      <th className="py-3 px-4 text-left">SIDE</th>
                      <th className="py-3 px-4 text-right">ENTRY</th>
                      <th className="py-3 px-4 text-right">PNL</th>
                      <th className="py-3 px-4 text-right">TIME</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trades.map((trade) => (
                      <tr
                        key={trade.id}
                        className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors"
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <img
                              src={`https://cdn.jsdelivr.net/npm/cryptocurrency-icons@0.18.1/svg/color/${cryptoIcons[trade.pair]}.svg`}
                              alt={trade.pair}
                              className="w-5 h-5"
                            />
                            <span className="text-white font-medium text-sm">
                              {trade.pair}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg ${
                              trade.side === "BUY"
                                ? "bg-emerald-500/20 text-emerald-400"
                                : "bg-red-500/20 text-red-400"
                            }`}
                          >
                            {trade.side === "BUY" ? (
                              <ArrowUpRight className="w-3 h-3" />
                            ) : (
                              <ArrowDownRight className="w-3 h-3" />
                            )}
                            {trade.side}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right text-sm text-slate-300">
                          {trade.entry}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <span
                            className={`text-sm font-medium ${
                              trade.pnl.startsWith("+")
                                ? "text-emerald-400"
                                : "text-red-400"
                            }`}
                          >
                            {trade.pnl}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right text-xs text-slate-500">
                          {trade.time}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* AI Signal Strength */}
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-4">
                  <BarChart3 className="w-5 h-5 text-cyan-400" />
                  <h3 className="text-lg font-bold text-white">AI Signal Strength</h3>
                </div>
                <div className="space-y-3">
                  {signalData.map((signal) => (
                    <div key={signal.symbol} className="flex items-center gap-3">
                      <img
                        src={`https://cdn.jsdelivr.net/npm/cryptocurrency-icons@0.18.1/svg/color/${signal.icon}.svg`}
                        alt={signal.symbol}
                        className="w-6 h-6"
                      />
                      <span className="text-white font-medium text-sm w-10">
                        {signal.symbol}
                      </span>
                      <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-1000 ${
                            signal.strength >= 80
                              ? "bg-emerald-400"
                              : signal.strength >= 60
                              ? "bg-cyan-400"
                              : signal.strength >= 40
                              ? "bg-yellow-400"
                              : "bg-red-400"
                          }`}
                          style={{ width: `${signal.strength}%` }}
                        />
                      </div>
                      <span className="text-sm text-slate-400 w-10 text-right">
                        {signal.strength}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Overall Market */}
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-emerald-400" />
                  <h3 className="text-lg font-bold text-white">Overall Market</h3>
                </div>
                <div className="text-center mb-4">
                  <span className="text-2xl font-bold text-emerald-400">Bullish</span>
                </div>
                <div className="flex gap-2">
                  <div className="flex-1 text-center bg-emerald-500/10 border border-emerald-500/20 rounded-xl py-3">
                    <p className="text-lg font-bold text-emerald-400">{buyPct}%</p>
                    <p className="text-xs text-slate-500">BUY</p>
                  </div>
                  <div className="flex-1 text-center bg-slate-800 border border-slate-700 rounded-xl py-3">
                    <p className="text-lg font-bold text-slate-300">{holdPct}%</p>
                    <p className="text-xs text-slate-500">HOLD</p>
                  </div>
                  <div className="flex-1 text-center bg-red-500/10 border border-red-500/20 rounded-xl py-3">
                    <p className="text-lg font-bold text-red-400">{sellPct}%</p>
                    <p className="text-xs text-slate-500">SELL</p>
                  </div>
                </div>
              </div>

              {/* Bot Status */}
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-purple-400" />
                  <h3 className="text-lg font-bold text-white">Bot Status</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-400">Neural Load</span>
                    <span className="text-sm text-emerald-400 font-medium">Optimal</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-400">Uptime</span>
                    <span className="text-sm text-white font-medium">99.97%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-400">Exchanges</span>
                    <span className="text-sm text-white font-medium">50+ Connected</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-400">Latency</span>
                    <span className="text-sm text-cyan-400 font-medium">&lt;1ms</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
