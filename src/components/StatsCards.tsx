"use client";

import { TrendingUp, TrendingDown, DollarSign, Percent } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
  color: "emerald" | "cyan" | "purple" | "orange";
}

function StatsCard({ title, value, change, icon, color }: StatsCardProps) {
  const isPositive = change >= 0;

  const colorClasses = {
    emerald: "from-emerald-500/20 to-emerald-500/5 border-emerald-500/30",
    cyan: "from-cyan-500/20 to-cyan-500/5 border-cyan-500/30",
    purple: "from-purple-500/20 to-purple-500/5 border-purple-500/30",
    orange: "from-orange-500/20 to-orange-500/5 border-orange-500/30",
  };

  const iconColorClasses = {
    emerald: "from-emerald-400 to-emerald-600",
    cyan: "from-cyan-400 to-cyan-600",
    purple: "from-purple-400 to-purple-600",
    orange: "from-orange-400 to-orange-600",
  };

  return (
    <div
      className={`bg-gradient-to-br ${colorClasses[color]} border rounded-xl sm:rounded-2xl p-4 sm:p-6 transition-transform hover:scale-[1.02]`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-slate-400 text-xs sm:text-sm font-medium">{title}</p>
          <p className="text-xl sm:text-3xl font-bold text-white mt-1 sm:mt-2 truncate">{value}</p>
          <div className="flex items-center gap-1 mt-1 sm:mt-2 flex-wrap">
            {isPositive ? (
              <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-400" />
            ) : (
              <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4 text-red-400" />
            )}
            <span
              className={`text-xs sm:text-sm font-medium ${isPositive ? "text-emerald-400" : "text-red-400"}`}
            >
              {isPositive ? "+" : ""}
              {change}%
            </span>
            <span className="text-slate-500 text-xs sm:text-sm hidden sm:inline">vs last month</span>
          </div>
        </div>
        <div
          className={`w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br ${iconColorClasses[color]} rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0 ml-2`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

export default function StatsCards() {
  const stats = [
    {
      title: "Total Balance",
      value: "$84,245.00",
      change: 12.5,
      icon: <DollarSign className="w-6 h-6 text-white" />,
      color: "emerald" as const,
    },
    {
      title: "Total Profit",
      value: "$12,628.00",
      change: 8.2,
      icon: <TrendingUp className="w-6 h-6 text-white" />,
      color: "cyan" as const,
    },
    {
      title: "Total Invested",
      value: "$65,500.00",
      change: 5.4,
      icon: <Percent className="w-6 h-6 text-white" />,
      color: "purple" as const,
    },
    {
      title: "ROI",
      value: "19.27%",
      change: -2.1,
      icon: <TrendingUp className="w-6 h-6 text-white" />,
      color: "orange" as const,
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
      {stats.map((stat) => (
        <StatsCard key={stat.title} {...stat} />
      ))}
    </div>
  );
}
