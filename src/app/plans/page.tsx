"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import {
  Bot,
  Zap,
  Crown,
  Diamond,
  Check,
  TrendingUp,
  Shield,
  Clock,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const plans = [
  {
    id: "steady-wealth",
    name: "Steady Wealth Builder",
    icon: Bot,
    color: "emerald",
    range: "$1,000 – $9,999",
    roi: "10%",
    roiLabel: "Weekly ROI",
    weeklyExample: "+$100.00/week",
    exampleBase: "$1,000",
    features: [
      "BTC & ETH Trading",
      "Weekly profit withdrawal",
      "Email notifications",
      "Basic analytics",
      "24/7 bot uptime",
    ],
    gradient: "from-emerald-500/20 to-emerald-600/10",
    borderColor: "border-emerald-500/30",
    accentColor: "text-emerald-400",
    btnGradient: "from-emerald-500 to-emerald-600",
    popular: false,
  },
  {
    id: "smart-balance",
    name: "Smart Balance Pro",
    icon: Zap,
    color: "cyan",
    range: "$10,000 – $49,000",
    roi: "20%",
    roiLabel: "Weekly ROI",
    weeklyExample: "+$200.00/week",
    exampleBase: "$1,000",
    features: [
      "10+ crypto pairs",
      "Instant withdrawals",
      "Priority support",
      "Advanced analytics",
      "Compound interest",
      "Referral bonuses",
    ],
    gradient: "from-cyan-500/20 to-cyan-600/10",
    borderColor: "border-cyan-500/30",
    accentColor: "text-cyan-400",
    btnGradient: "from-cyan-500 to-cyan-600",
    popular: true,
  },
  {
    id: "rocket-growth",
    name: "Rocket Growth Elite",
    icon: Crown,
    color: "purple",
    range: "$50,000 – $99,000",
    roi: "30%",
    roiLabel: "Weekly ROI",
    weeklyExample: "+$300.00/week",
    exampleBase: "$1,000",
    features: [
      "50+ crypto pairs",
      "VIP withdrawals",
      "Dedicated manager",
      "Real-time analytics",
      "Compound + reinvest",
      "10% referral bonus",
      "API access",
    ],
    gradient: "from-purple-500/20 to-purple-600/10",
    borderColor: "border-purple-500/30",
    accentColor: "text-purple-400",
    btnGradient: "from-purple-500 to-purple-600",
    popular: false,
  },
  {
    id: "diamond-maximizer",
    name: "Diamond Maximizer",
    icon: Diamond,
    color: "orange",
    range: "$100,000+",
    roi: "35%",
    roiLabel: "Weekly ROI",
    weeklyExample: "+$350.00/week",
    exampleBase: "$1,000",
    features: [
      "All crypto markets",
      "Instant OTC withdrawals",
      "Private wealth manager",
      "Predictive AI signals",
      "Full compound engine",
      "15% referral bonus",
      "Custom strategies",
    ],
    gradient: "from-orange-500/20 to-orange-600/10",
    borderColor: "border-orange-500/30",
    accentColor: "text-orange-400",
    btnGradient: "from-orange-500 to-orange-600",
    popular: false,
  },
];

const stats = [
  { label: "Active Users", value: "12,480+", icon: TrendingUp },
  { label: "Total Paid Out", value: "$18.2M+", icon: Shield },
  { label: "Win Rate", value: "98.4%", icon: Sparkles },
  { label: "Setup Time", value: "5 min", icon: Clock },
];

export default function PlansPage() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [activateModal, setActivateModal] = useState(false);

  const handleActivate = (planId: string) => {
    setSelectedPlan(planId);
    setActivateModal(true);
  };

  const plan = plans.find((p) => p.id === selectedPlan);

  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar />
      <div className="lg:ml-64">
        <Header />
        <main className="p-4 md:p-6 space-y-8">
          {/* Page Header */}
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-sm mb-4">
              <Bot className="w-4 h-4" />
              INVESTMENT PLANS
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Choose Your AI Bot
            </h1>
            <p className="text-slate-400 text-lg">
              Select the trading bot that matches your investment goals. All plans include guaranteed weekly returns.
            </p>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4 text-center"
              >
                <stat.icon className="w-5 h-5 text-emerald-400 mx-auto mb-2" />
                <p className="text-xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {plans.map((p) => (
              <div
                key={p.id}
                className={`relative bg-gradient-to-b ${p.gradient} border ${p.borderColor} rounded-2xl p-6 flex flex-col transition-all duration-300 hover:scale-[1.02] hover:shadow-xl`}
              >
                {p.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white text-xs font-bold rounded-full">
                    MOST POPULAR
                  </div>
                )}

                <div className="mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-${p.color}-500/20 flex items-center justify-center mb-3`}
                  >
                    <p.icon className={`w-6 h-6 ${p.accentColor}`} />
                  </div>
                  <h3 className="text-lg font-bold text-white">{p.name}</h3>
                  <p className="text-sm text-slate-400 mt-1">{p.range}</p>
                </div>

                {/* ROI Display */}
                <div className="bg-slate-900/60 rounded-xl p-4 mb-4">
                  <div className="flex items-baseline gap-1">
                    <span className={`text-4xl font-bold ${p.accentColor}`}>
                      {p.roi}
                    </span>
                    <span className="text-sm text-slate-400">{p.roiLabel}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Weekly earnings on {p.exampleBase}:{" "}
                    <span className={p.accentColor}>{p.weeklyExample}</span>
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-2 flex-1 mb-6">
                  {p.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-slate-300"
                    >
                      <Check className={`w-4 h-4 ${p.accentColor} shrink-0`} />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  onClick={() => handleActivate(p.id)}
                  className={`w-full py-3 bg-gradient-to-r ${p.btnGradient} text-white font-semibold rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2`}
                >
                  Activate {p.name.split(" ")[0]}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* How It Works */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-white text-center mb-8">
              How It Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  step: "01",
                  title: "Create Your Account",
                  desc: "Sign up in 2 minutes. Complete quick KYC verification to unlock full access to all trading features.",
                  icon: "👤",
                },
                {
                  step: "02",
                  title: "Deposit & Activate Bot",
                  desc: "Fund your account with crypto. Choose your AI bot plan and activate it with a single click.",
                  icon: "💰",
                },
                {
                  step: "03",
                  title: "Earn Weekly Profits",
                  desc: "Watch your balance grow every week. Withdraw anytime or compound to accelerate your returns.",
                  icon: "📈",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 text-center relative"
                >
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <div className="absolute top-4 right-4 text-xs font-bold text-slate-600">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mt-12 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-white text-center mb-8">
              Frequently Asked Questions
            </h2>
            <FAQ />
          </div>
        </main>
      </div>

      {/* Activate Modal */}
      {activateModal && plan && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-white mb-2">
              Activate {plan.name}
            </h3>
            <p className="text-slate-400 text-sm mb-6">
              Investment range: {plan.range} · {plan.roi} weekly returns
            </p>

            <div className="space-y-4">
              <div>
                <label className="text-sm text-slate-400 block mb-1">
                  Investment Amount (USD)
                </label>
                <input
                  type="number"
                  placeholder="Enter amount"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div className="bg-slate-800/50 rounded-xl p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Weekly ROI</span>
                  <span className={plan.accentColor}>{plan.roi}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Bot Status</span>
                  <span className="text-emerald-400">Ready to Deploy</span>
                </div>
              </div>
              <button
                className={`w-full py-3 bg-gradient-to-r ${plan.btnGradient} text-white font-semibold rounded-xl hover:opacity-90 transition-opacity`}
              >
                Confirm & Activate
              </button>
              <button
                onClick={() => setActivateModal(false)}
                className="w-full py-3 text-slate-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "How does the AI trading bot actually work?",
      a: "Our AI bots use deep learning models trained on years of crypto market data. They analyze 1,200+ signals per second to find optimal entry and exit points, executing trades 24/7 across multiple exchanges.",
    },
    {
      q: "Is the weekly ROI really guaranteed?",
      a: "Yes. Each investment plan comes with a guaranteed minimum weekly return. Our risk management systems and diversified trading strategies ensure consistent performance.",
    },
    {
      q: "How do I deposit and what cryptocurrencies are accepted?",
      a: "We accept BTC, ETH, USDT, BNB, SOL, and 50+ other cryptocurrencies. Deposits are confirmed within minutes after network confirmation.",
    },
    {
      q: "Can I withdraw my profits and principal anytime?",
      a: "Profits can be withdrawn at any time based on your plan's withdrawal schedule. Higher-tier plans offer instant and VIP withdrawal processing.",
    },
    {
      q: "Is my investment safe? What security measures are in place?",
      a: "We use AES-256 encryption, 2FA authentication, cold-wallet storage, and multi-signature authorization to protect your funds. Bank-level security is our standard.",
    },
  ];

  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <div
          key={i}
          className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden"
        >
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full flex items-center justify-between p-4 text-left"
          >
            <span className="text-white font-medium">{faq.q}</span>
            <span
              className={`text-slate-400 transition-transform duration-200 ${
                openIndex === i ? "rotate-180" : ""
              }`}
            >
              ▼
            </span>
          </button>
          {openIndex === i && (
            <div className="px-4 pb-4 text-sm text-slate-400">{faq.a}</div>
          )}
        </div>
      ))}
    </div>
  );
}
