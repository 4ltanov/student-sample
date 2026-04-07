"use client";

import { Search, Bell, ChevronDown } from "lucide-react";

export default function Header() {
  return (
    <header className="h-16 bg-slate-900/50 backdrop-blur-xl border-b border-slate-800 flex items-center justify-between px-4 sm:px-6">
      {/* Left spacer for mobile menu button */}
      <div className="w-12 lg:hidden" />

      {/* Search Bar */}
      <div className="flex-1 max-w-xl mx-4 hidden sm:block">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <input
            type="text"
            placeholder="Search assets, markets, news..."
            className="w-full pl-12 pr-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all"
          />
        </div>
      </div>

      {/* Mobile Search Button */}
      <button className="sm:hidden p-2 text-slate-400 hover:text-white transition-colors">
        <Search className="w-6 h-6" />
      </button>

      {/* Right Section */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Market Status - Hidden on mobile */}
        <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-slate-800/50 rounded-xl">
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-sm text-slate-300">Market Open</span>
        </div>

        {/* Mobile Market Status Dot */}
        <div className="md:hidden flex items-center gap-1 px-2 py-2 bg-slate-800/50 rounded-lg">
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
        </div>

        {/* Notifications */}
        <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
          <Bell className="w-5 h-5 sm:w-6 sm:h-6" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {/* Currency Selector - Simplified on mobile */}
        <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 bg-slate-800/50 rounded-xl text-slate-300 hover:text-white transition-colors">
          <span className="text-sm font-medium">USD</span>
          <ChevronDown className="w-4 h-4 hidden sm:block" />
        </button>
      </div>
    </header>
  );
}
