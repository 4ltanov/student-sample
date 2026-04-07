"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import {
  Users,
  Gift,
  Copy,
  Check,
  DollarSign,
  TrendingUp,
  UserPlus,
  Share2,
  Award,
  ArrowRight,
} from "lucide-react";

const referralTiers = [
  {
    level: "Bronze",
    referrals: "1-10",
    commission: "5%",
    color: "text-orange-400",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/20",
  },
  {
    level: "Silver",
    referrals: "11-50",
    commission: "7%",
    color: "text-slate-300",
    bgColor: "bg-slate-500/10",
    borderColor: "border-slate-500/20",
  },
  {
    level: "Gold",
    referrals: "51-100",
    commission: "10%",
    color: "text-yellow-400",
    bgColor: "bg-yellow-500/10",
    borderColor: "border-yellow-500/20",
  },
  {
    level: "Platinum",
    referrals: "100+",
    commission: "15%",
    color: "text-cyan-400",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/20",
  },
];

const referralHistory = [
  { user: "alex_t***", date: "2026-04-05", invested: "$5,000", commission: "$250.00", status: "Paid" },
  { user: "maria_k***", date: "2026-04-03", invested: "$10,000", commission: "$500.00", status: "Paid" },
  { user: "john_d***", date: "2026-04-01", invested: "$2,500", commission: "$125.00", status: "Paid" },
  { user: "sarah_m***", date: "2026-03-28", invested: "$15,000", commission: "$750.00", status: "Pending" },
  { user: "chen_w***", date: "2026-03-25", invested: "$8,000", commission: "$400.00", status: "Paid" },
];

export default function ReferralPage() {
  const [copied, setCopied] = useState(false);
  const referralLink = "https://InvestproX.com/ref/JD84245";
  const referralCode = "JD84245";

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar />
      <div className="lg:ml-64">
        <Header />
        <main className="p-4 md:p-6 space-y-6">
          {/* Page Header */}
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 text-sm mb-4">
              <Gift className="w-4 h-4" />
              REFERRAL PROGRAM
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Earn More by Sharing
            </h1>
            <p className="text-slate-400 text-lg">
              Earn up to 15% lifetime commissions on every investment your referrals make. Build passive income stacks.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4 text-center">
              <Users className="w-5 h-5 text-emerald-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">24</p>
              <p className="text-xs text-slate-500">Total Referrals</p>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4 text-center">
              <DollarSign className="w-5 h-5 text-cyan-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">$2,025</p>
              <p className="text-xs text-slate-500">Total Earned</p>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4 text-center">
              <TrendingUp className="w-5 h-5 text-purple-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">$340</p>
              <p className="text-xs text-slate-500">This Month</p>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4 text-center">
              <Award className="w-5 h-5 text-yellow-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">Silver</p>
              <p className="text-xs text-slate-500">Current Tier</p>
            </div>
          </div>

          {/* Referral Link */}
          <div className="bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/20 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Share2 className="w-5 h-5 text-purple-400" />
              Your Referral Link
            </h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 bg-slate-900/80 border border-slate-700 rounded-xl px-4 py-3 flex items-center gap-2">
                <span className="text-slate-300 text-sm truncate flex-1">
                  {referralLink}
                </span>
              </div>
              <button
                onClick={handleCopy}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2 justify-center"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy Link
                  </>
                )}
              </button>
            </div>
            <div className="mt-3 flex items-center gap-4">
              <span className="text-sm text-slate-400">
                Referral Code: <span className="text-white font-mono">{referralCode}</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {/* Commission Tiers */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">Commission Tiers</h3>
              <div className="space-y-3">
                {referralTiers.map((tier) => (
                  <div
                    key={tier.level}
                    className={`${tier.bgColor} border ${tier.borderColor} rounded-xl p-4 flex items-center justify-between`}
                  >
                    <div>
                      <p className={`font-bold ${tier.color}`}>{tier.level}</p>
                      <p className="text-xs text-slate-400">
                        {tier.referrals} referrals
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-white">{tier.commission}</p>
                      <p className="text-xs text-slate-500">Lifetime commission</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* How It Works */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">How Referrals Work</h3>
              <div className="space-y-6">
                {[
                  {
                    step: 1,
                    icon: Share2,
                    title: "Share Your Link",
                    desc: "Share your unique referral link with friends, family, or on social media.",
                  },
                  {
                    step: 2,
                    icon: UserPlus,
                    title: "They Sign Up & Invest",
                    desc: "When someone signs up using your link and makes an investment, you get credited.",
                  },
                  {
                    step: 3,
                    icon: DollarSign,
                    title: "Earn Commission",
                    desc: "Receive a percentage of their investment as commission — for life!",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{item.title}</p>
                      <p className="text-sm text-slate-400 mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Referral History */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Referral History</h3>
              <button className="text-sm text-emerald-400 hover:text-emerald-300 flex items-center gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-xs text-slate-500 border-b border-slate-800">
                    <th className="py-3 px-4 text-left">USER</th>
                    <th className="py-3 px-4 text-left">DATE</th>
                    <th className="py-3 px-4 text-right">INVESTED</th>
                    <th className="py-3 px-4 text-right">COMMISSION</th>
                    <th className="py-3 px-4 text-right">STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {referralHistory.map((ref, i) => (
                    <tr
                      key={i}
                      className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors"
                    >
                      <td className="py-3 px-4 text-sm text-white">{ref.user}</td>
                      <td className="py-3 px-4 text-sm text-slate-400">{ref.date}</td>
                      <td className="py-3 px-4 text-sm text-white text-right">{ref.invested}</td>
                      <td className="py-3 px-4 text-sm text-emerald-400 text-right font-medium">
                        {ref.commission}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span
                          className={`text-xs px-2 py-1 rounded-lg ${
                            ref.status === "Paid"
                              ? "bg-emerald-500/20 text-emerald-400"
                              : "bg-yellow-500/20 text-yellow-400"
                          }`}
                        >
                          {ref.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
