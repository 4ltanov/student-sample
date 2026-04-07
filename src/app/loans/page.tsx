"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import {
  Landmark,
  Percent,
  Zap,
  RotateCcw,
  Shield,
  ArrowRight,
  Bitcoin,
  DollarSign,
  Clock,
  CheckCircle2,
} from "lucide-react";

const loanFeatures = [
  {
    icon: Bitcoin,
    title: "Keep Your Coins",
    desc: "Your crypto stays safe in vault while you use the cash.",
  },
  {
    icon: Percent,
    title: "Low Interest",
    desc: "Just 8% annually — far less than credit cards.",
  },
  {
    icon: Zap,
    title: "Fast Approval",
    desc: "Applications reviewed within 24 hours.",
  },
  {
    icon: RotateCcw,
    title: "Repay Anytime",
    desc: "No prepayment penalty. Repay early, save on interest.",
  },
];

const loanStats = [
  { label: "Loan-to-Value", value: "50% LTV" },
  { label: "Min Loan", value: "$100+" },
  { label: "Annual Rate", value: "8%" },
];

const paymentMethods = [
  { name: "Bank Transfer", icon: "🏦" },
  { name: "PayPal", icon: "💳" },
  { name: "Zelle", icon: "⚡" },
  { name: "CashApp", icon: "💵" },
];

const activeLoans = [
  {
    id: "LOAN-001",
    collateral: "1.5 BTC",
    collateralValue: "$102,492",
    loanAmount: "$50,000",
    rate: "8%",
    status: "Active",
    dueDate: "2026-07-15",
    remaining: "$48,200",
  },
  {
    id: "LOAN-002",
    collateral: "25 ETH",
    collateralValue: "$52,207",
    loanAmount: "$25,000",
    rate: "8%",
    status: "Active",
    dueDate: "2026-09-01",
    remaining: "$25,000",
  },
];

const acceptedCollateral = [
  { symbol: "BTC", name: "Bitcoin", ltv: "50%", icon: "btc" },
  { symbol: "ETH", name: "Ethereum", ltv: "50%", icon: "eth" },
  { symbol: "BNB", name: "BNB", ltv: "40%", icon: "bnb" },
  { symbol: "SOL", name: "Solana", ltv: "40%", icon: "sol" },
  { symbol: "XRP", name: "XRP", ltv: "35%", icon: "xrp" },
];

export default function LoansPage() {
  const [collateralType, setCollateralType] = useState("BTC");
  const [collateralAmount, setCollateralAmount] = useState("");
  const [showApplyModal, setShowApplyModal] = useState(false);

  const selectedCollateral = acceptedCollateral.find(
    (c) => c.symbol === collateralType
  );

  const collateralPrices: Record<string, number> = {
    BTC: 68328,
    ETH: 2088,
    BNB: 597,
    SOL: 79,
    XRP: 1.3,
  };

  const collateralValue = parseFloat(collateralAmount || "0") * (collateralPrices[collateralType] || 0);
  const ltvPercent = parseInt(selectedCollateral?.ltv || "50") / 100;
  const maxLoan = collateralValue * ltvPercent;

  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar />
      <div className="lg:ml-64">
        <Header />
        <main className="p-4 md:p-6 space-y-6">
          {/* Page Header */}
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-sm mb-4">
              <Landmark className="w-4 h-4" />
              CRYPTO LOANS
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Get Cash, Hold Your Crypto
            </h1>
            <p className="text-slate-400 text-lg">
              {"Don't sell your Bitcoin or Ethereum just to get cash. Lock it as collateral, receive USD instantly, repay when ready — and get your crypto back."}
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {loanFeatures.map((feature) => (
              <div
                key={feature.title}
                className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5"
              >
                <feature.icon className="w-8 h-8 text-cyan-400 mb-3" />
                <h3 className="text-white font-bold mb-1">{feature.title}</h3>
                <p className="text-sm text-slate-400">{feature.desc}</p>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-4 justify-center">
            {loanStats.map((stat) => (
              <div
                key={stat.label}
                className="bg-cyan-500/10 border border-cyan-500/20 rounded-xl px-6 py-3 text-center"
              >
                <p className="text-lg font-bold text-white">{stat.value}</p>
                <p className="text-xs text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {/* Loan Calculator */}
            <div className="bg-gradient-to-b from-cyan-500/10 to-slate-900/50 border border-cyan-500/20 rounded-2xl p-6">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-cyan-400" />
                Loan Calculator
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="text-sm text-slate-400 block mb-2">
                    Collateral Type
                  </label>
                  <div className="flex gap-2 flex-wrap">
                    {acceptedCollateral.map((c) => (
                      <button
                        key={c.symbol}
                        onClick={() => setCollateralType(c.symbol)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                          collateralType === c.symbol
                            ? "bg-cyan-500/20 border border-cyan-500/40 text-cyan-400"
                            : "bg-slate-800 border border-slate-700 text-slate-400 hover:text-white"
                        }`}
                      >
                        <img
                          src={`https://cdn.jsdelivr.net/npm/cryptocurrency-icons@0.18.1/svg/color/${c.icon}.svg`}
                          alt={c.symbol}
                          className="w-5 h-5"
                        />
                        {c.symbol}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm text-slate-400 block mb-2">
                    Collateral Amount ({collateralType})
                  </label>
                  <input
                    type="number"
                    value={collateralAmount}
                    onChange={(e) => setCollateralAmount(e.target.value)}
                    placeholder={`Enter ${collateralType} amount`}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="bg-slate-900/80 rounded-xl p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Collateral Value</span>
                    <span className="text-white font-medium">
                      ${collateralValue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">LTV Ratio</span>
                    <span className="text-cyan-400">{selectedCollateral?.ltv}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Annual Rate</span>
                    <span className="text-white">8%</span>
                  </div>
                  <div className="border-t border-slate-700 pt-2 flex justify-between">
                    <span className="text-slate-400 font-medium">Max Loan Amount</span>
                    <span className="text-xl font-bold text-cyan-400">
                      ${maxLoan.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setShowApplyModal(true)}
                  className="w-full py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  Apply for Loan
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Send To / Payment Methods */}
            <div className="space-y-6">
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">
                  Receive Cash Via
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {paymentMethods.map((method) => (
                    <div
                      key={method.name}
                      className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 flex items-center gap-3 hover:border-cyan-500/30 transition-colors cursor-pointer"
                    >
                      <span className="text-2xl">{method.icon}</span>
                      <span className="text-white text-sm font-medium">
                        {method.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Accepted Collateral */}
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-emerald-400" />
                  Accepted Collateral
                </h3>
                <div className="space-y-2">
                  {acceptedCollateral.map((c) => (
                    <div
                      key={c.symbol}
                      className="flex items-center justify-between py-2 border-b border-slate-800/50 last:border-0"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={`https://cdn.jsdelivr.net/npm/cryptocurrency-icons@0.18.1/svg/color/${c.icon}.svg`}
                          alt={c.symbol}
                          className="w-6 h-6"
                        />
                        <div>
                          <p className="text-white text-sm font-medium">{c.name}</p>
                          <p className="text-xs text-slate-500">{c.symbol}</p>
                        </div>
                      </div>
                      <span className="text-cyan-400 text-sm font-medium">
                        {c.ltv} LTV
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Active Loans */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-purple-400" />
                My Active Loans
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-xs text-slate-500 border-b border-slate-800">
                    <th className="py-3 px-4 text-left">LOAN ID</th>
                    <th className="py-3 px-4 text-left">COLLATERAL</th>
                    <th className="py-3 px-4 text-right">LOAN AMOUNT</th>
                    <th className="py-3 px-4 text-right">RATE</th>
                    <th className="py-3 px-4 text-right">REMAINING</th>
                    <th className="py-3 px-4 text-right">DUE DATE</th>
                    <th className="py-3 px-4 text-right">STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {activeLoans.map((loan) => (
                    <tr
                      key={loan.id}
                      className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors"
                    >
                      <td className="py-3 px-4 text-sm text-white font-mono">
                        {loan.id}
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="text-sm text-white">{loan.collateral}</p>
                          <p className="text-xs text-slate-500">
                            ≈ {loan.collateralValue}
                          </p>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-white text-right">
                        {loan.loanAmount}
                      </td>
                      <td className="py-3 px-4 text-sm text-cyan-400 text-right">
                        {loan.rate}
                      </td>
                      <td className="py-3 px-4 text-sm text-white text-right font-medium">
                        {loan.remaining}
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-400 text-right">
                        {loan.dueDate}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className="text-xs px-2 py-1 rounded-lg bg-emerald-500/20 text-emerald-400">
                          {loan.status}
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

      {/* Apply Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-md w-full">
            <div className="text-center mb-6">
              <CheckCircle2 className="w-12 h-12 text-cyan-400 mx-auto mb-3" />
              <h3 className="text-xl font-bold text-white">Loan Application</h3>
              <p className="text-slate-400 text-sm mt-1">
                Complete your loan request
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-800/50 rounded-xl p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Collateral</span>
                  <span className="text-white">
                    {collateralAmount || "0"} {collateralType}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Max Loan</span>
                  <span className="text-cyan-400 font-medium">
                    ${maxLoan.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              <div>
                <label className="text-sm text-slate-400 block mb-1">
                  Loan Amount (USD)
                </label>
                <input
                  type="number"
                  placeholder="Enter desired loan amount"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="text-sm text-slate-400 block mb-1">
                  Receive Via
                </label>
                <select className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500">
                  <option>Bank Transfer</option>
                  <option>PayPal</option>
                  <option>Zelle</option>
                  <option>CashApp</option>
                </select>
              </div>

              <button className="w-full py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity">
                Submit Application
              </button>
              <button
                onClick={() => setShowApplyModal(false)}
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
