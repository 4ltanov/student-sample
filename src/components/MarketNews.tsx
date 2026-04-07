"use client";

import { Newspaper, Clock, ExternalLink } from "lucide-react";

interface NewsItem {
  id: string;
  title: string;
  source: string;
  time: string;
  category: string;
}

const news: NewsItem[] = [
  {
    id: "1",
    title: "Bitcoin Surges Past $43K as Institutional Interest Grows",
    source: "CryptoNews",
    time: "5 min ago",
    category: "Crypto",
  },
  {
    id: "2",
    title: "Fed Signals Potential Rate Cuts in Q2 2026",
    source: "Bloomberg",
    time: "15 min ago",
    category: "Economy",
  },
  {
    id: "3",
    title: "Apple Reports Record Q4 Earnings, Stock Jumps 3%",
    source: "CNBC",
    time: "1 hour ago",
    category: "Stocks",
  },
  {
    id: "4",
    title: "Ethereum 2.0 Upgrade Shows Promising Results",
    source: "CoinDesk",
    time: "2 hours ago",
    category: "Crypto",
  },
];

const categoryColors: Record<string, string> = {
  Crypto: "bg-orange-500/20 text-orange-400",
  Economy: "bg-blue-500/20 text-blue-400",
  Stocks: "bg-emerald-500/20 text-emerald-400",
};

export default function MarketNews() {
  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl sm:rounded-2xl p-4 sm:p-6">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-purple-500/20 rounded-lg sm:rounded-xl flex items-center justify-center">
            <Newspaper className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white">Market News</h2>
            <p className="text-slate-400 text-xs sm:text-sm">Latest updates</p>
          </div>
        </div>
        <button className="text-emerald-400 hover:text-emerald-300 text-xs sm:text-sm font-medium transition-colors">
          View All →
        </button>
      </div>

      <div className="space-y-3 sm:space-y-4">
        {news.map((item) => (
          <div
            key={item.id}
            className="group p-3 sm:p-4 bg-slate-800/30 rounded-xl hover:bg-slate-800/50 transition-all cursor-pointer"
          >
            <div className="flex items-start justify-between gap-2 sm:gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
                  <span
                    className={`px-1.5 sm:px-2 py-0.5 rounded text-xs font-medium ${categoryColors[item.category]}`}
                  >
                    {item.category}
                  </span>
                  <div className="flex items-center gap-1 text-slate-500 text-xs">
                    <Clock className="w-3 h-3" />
                    {item.time}
                  </div>
                </div>
                <h3 className="text-white font-medium group-hover:text-emerald-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-sm mt-1">{item.source}</p>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition-colors flex-shrink-0" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
