"use client";

import { useState } from "react";
import {
  Wallet as WalletIcon,
  ArrowUpRight,
  ArrowDownLeft,
  Plus,
  RefreshCw,
  Copy,
  ExternalLink,
  CreditCard,
  Building2,
  Check,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import DepositModal from "@/components/DepositModal";
import WithdrawModal from "@/components/WithdrawModal";

const wallets = [
  {
    id: 1,
    name: "Main Wallet",
    type: "crypto",
    balance: 45678.9,
    currency: "USD",
    assets: [
      { symbol: "BTC", amount: 0.682, value: 29489 },
      { symbol: "ETH", amount: 8.98, value: 21070 },
      { symbol: "SOL", amount: 85.7, value: 8436 },
    ],
  },
  {
    id: 2,
    name: "Trading Account",
    type: "trading",
    balance: 25480.0,
    currency: "USD",
    available: 18500,
    inOrders: 6980,
  },
  {
    id: 3,
    name: "Bank Account",
    type: "bank",
    balance: 13086.1,
    currency: "USD",
    bankName: "Chase Bank",
    accountEnding: "4521",
  },
];

const recentActivity = [
  { id: 1, type: "deposit", amount: 5000, currency: "USD", date: "Today, 2:30 PM", status: "completed" },
  { id: 2, type: "withdraw", amount: 1200, currency: "USD", date: "Yesterday, 4:15 PM", status: "completed" },
  { id: 3, type: "transfer", amount: 0.5, currency: "BTC", date: "Feb 20, 10:00 AM", status: "pending" },
  { id: 4, type: "deposit", amount: 2500, currency: "USD", date: "Feb 19, 9:30 AM", status: "completed" },
];

export default function WalletPage() {
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false);
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState<string | null>(null);

  const totalBalance = wallets.reduce((sum, w) => sum + w.balance, 0);

  const copyToClipboard = (address: string, symbol: string) => {
    navigator.clipboard.writeText(address);
    setCopiedAddress(symbol);
    setTimeout(() => setCopiedAddress(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar />
      <div className="ml-0 lg:ml-64">
        <Header />
        <main className="p-4 sm:p-6 space-y-4 sm:space-y-6">
          {/* Total Balance Card */}
          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/10 border border-purple-500/30 rounded-xl sm:rounded-2xl p-4 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <p className="text-slate-400 text-sm sm:text-lg">Total Balance</p>
                <p className="text-3xl sm:text-5xl font-bold text-white mt-1 sm:mt-2">
                  ${totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </p>
                <p className="text-slate-400 mt-1 sm:mt-2 text-sm">Across all wallets</p>
              </div>
              <div className="flex gap-2 sm:gap-3">
                <button
                  onClick={() => setIsDepositModalOpen(true)}
                  className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg sm:rounded-xl font-medium text-sm sm:text-base transition-colors"
                >
                  <ArrowDownLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                  Deposit
                </button>
                <button
                  onClick={() => setIsWithdrawModalOpen(true)}
                  className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg sm:rounded-xl font-medium text-sm sm:text-base transition-colors"
                >
                  <ArrowUpRight className="w-5 h-5" />
                  Withdraw
                </button>
                <button className="flex items-center gap-2 px-5 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-medium transition-colors">
                  <RefreshCw className="w-5 h-5" />
                  Transfer
                </button>
              </div>
            </div>
          </div>

          {/* Wallets Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wallets.map((wallet) => (
              <div
                key={wallet.id}
                className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        wallet.type === "crypto"
                          ? "bg-orange-500/20 text-orange-400"
                          : wallet.type === "trading"
                          ? "bg-emerald-500/20 text-emerald-400"
                          : "bg-blue-500/20 text-blue-400"
                      }`}
                    >
                      {wallet.type === "crypto" ? (
                        <WalletIcon className="w-6 h-6" />
                      ) : wallet.type === "trading" ? (
                        <CreditCard className="w-6 h-6" />
                      ) : (
                        <Building2 className="w-6 h-6" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{wallet.name}</h3>
                      <p className="text-sm text-slate-400 capitalize">{wallet.type}</p>
                    </div>
                  </div>
                  <button className="text-slate-400 hover:text-white">
                    <ExternalLink className="w-5 h-5" />
                  </button>
                </div>

                <div className="mb-4">
                  <p className="text-3xl font-bold text-white">
                    ${wallet.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </p>
                </div>

                {wallet.type === "crypto" && wallet.assets && (
                  <div className="space-y-2 pt-4 border-t border-slate-800">
                    {wallet.assets.map((asset) => (
                      <div key={asset.symbol} className="flex items-center justify-between text-sm">
                        <span className="text-slate-400">
                          {asset.amount} {asset.symbol}
                        </span>
                        <span className="text-white">${asset.value.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                )}

                {wallet.type === "trading" && (
                  <div className="space-y-2 pt-4 border-t border-slate-800 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Available</span>
                      <span className="text-emerald-400">${wallet.available?.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">In Orders</span>
                      <span className="text-yellow-400">${wallet.inOrders?.toLocaleString()}</span>
                    </div>
                  </div>
                )}

                {wallet.type === "bank" && (
                  <div className="space-y-2 pt-4 border-t border-slate-800 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Bank</span>
                      <span className="text-white">{wallet.bankName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Account</span>
                      <span className="text-white">****{wallet.accountEnding}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Add Wallet Card */}
            <div className="bg-slate-900/30 border border-dashed border-slate-700 rounded-2xl p-6 flex flex-col items-center justify-center min-h-[200px] hover:border-slate-600 transition-colors cursor-pointer">
              <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-slate-400 mb-3">
                <Plus className="w-6 h-6" />
              </div>
              <p className="text-slate-400 font-medium">Add New Wallet</p>
              <p className="text-slate-500 text-sm mt-1">Connect bank or crypto wallet</p>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Recent Activity</h2>
              <button className="text-emerald-400 hover:text-emerald-300 text-sm font-medium">
                View All →
              </button>
            </div>

            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center justify-between p-4 bg-slate-800/30 rounded-xl"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        activity.type === "deposit"
                          ? "bg-emerald-500/20 text-emerald-400"
                          : activity.type === "withdraw"
                          ? "bg-red-500/20 text-red-400"
                          : "bg-blue-500/20 text-blue-400"
                      }`}
                    >
                      {activity.type === "deposit" ? (
                        <ArrowDownLeft className="w-5 h-5" />
                      ) : activity.type === "withdraw" ? (
                        <ArrowUpRight className="w-5 h-5" />
                      ) : (
                        <RefreshCw className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-white capitalize">{activity.type}</p>
                      <p className="text-sm text-slate-400">{activity.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={`font-semibold ${
                        activity.type === "deposit" ? "text-emerald-400" : "text-white"
                      }`}
                    >
                      {activity.type === "deposit" ? "+" : "-"}
                      {activity.amount} {activity.currency}
                    </p>
                    <span
                      className={`text-xs px-2 py-0.5 rounded ${
                        activity.status === "completed"
                          ? "bg-emerald-500/20 text-emerald-400"
                          : "bg-yellow-500/20 text-yellow-400"
                      }`}
                    >
                      {activity.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Crypto Addresses */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">Deposit Addresses</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { symbol: "BTC", address: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh" },
                { symbol: "ETH", address: "0x71C7656EC7ab88b098defB751B7401B5f6d8976F" },
              ].map((crypto) => (
                <div key={crypto.symbol} className="p-4 bg-slate-800/30 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-white">{crypto.symbol} Address</span>
                    <button 
                      onClick={() => copyToClipboard(crypto.address, crypto.symbol)}
                      className="text-slate-400 hover:text-emerald-400 transition-colors"
                    >
                      {copiedAddress === crypto.symbol ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  <p className="text-sm text-slate-400 font-mono break-all">{crypto.address}</p>
                  {copiedAddress === crypto.symbol && (
                    <p className="text-xs text-emerald-400 mt-1">Copied to clipboard!</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      {/* Modals */}
      <DepositModal
        isOpen={isDepositModalOpen}
        onClose={() => setIsDepositModalOpen(false)}
        onDeposit={(amount, method) => {
          console.log(`Deposited $${amount} via ${method}`);
          // Here you would update state/API
        }}
      />
      <WithdrawModal
        isOpen={isWithdrawModalOpen}
        onClose={() => setIsWithdrawModalOpen(false)}
        onWithdraw={(amount, method) => {
          console.log(`Withdrew $${amount} via ${method}`);
          // Here you would update state/API
        }}
        balance={totalBalance}
      />
    </div>
  );
}
