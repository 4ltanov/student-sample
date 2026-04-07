"use client";

import { useState } from "react";
import { X, ArrowDownLeft, CreditCard, Building2, Bitcoin } from "lucide-react";

interface DepositModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDeposit: (amount: number, method: string) => void;
}

const paymentMethods = [
  { id: "bank", name: "Bank Transfer", icon: Building2, fee: "Free", time: "1-3 days" },
  { id: "card", name: "Credit/Debit Card", icon: CreditCard, fee: "2.5%", time: "Instant" },
  { id: "crypto", name: "Crypto Transfer", icon: Bitcoin, fee: "Network fee", time: "10-60 min" },
];

export default function DepositModal({ isOpen, onClose, onDeposit }: DepositModalProps) {
  const [amount, setAmount] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("card");
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const quickAmounts = [100, 500, 1000, 5000];

  const handleDeposit = async () => {
    if (!amount || parseFloat(amount) <= 0) return;
    
    setIsProcessing(true);
    // Simulate processing
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    onDeposit(parseFloat(amount), selectedMethod);
    setIsProcessing(false);
    setStep(3); // Success step
  };

  const resetAndClose = () => {
    setAmount("");
    setSelectedMethod("card");
    setStep(1);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={resetAndClose}
      />

      {/* Modal */}
      <div className="relative bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md mx-4 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center">
              <ArrowDownLeft className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Deposit Funds</h2>
              <p className="text-sm text-slate-400">Add money to your account</p>
            </div>
          </div>
          <button
            onClick={resetAndClose}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {step === 1 && (
            <>
              {/* Amount Input */}
              <div className="mb-6">
                <label className="block text-slate-400 text-sm mb-2">
                  Enter Amount
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-slate-400">
                    $
                  </span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-10 pr-4 py-4 bg-slate-800/50 border border-slate-700 rounded-xl text-2xl font-bold text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50"
                  />
                </div>
                <div className="flex gap-2 mt-3">
                  {quickAmounts.map((amt) => (
                    <button
                      key={amt}
                      onClick={() => setAmount(amt.toString())}
                      className="flex-1 py-2 bg-slate-800/50 hover:bg-slate-700 text-slate-300 rounded-lg text-sm font-medium transition-colors"
                    >
                      ${amt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Payment Methods */}
              <div className="mb-6">
                <label className="block text-slate-400 text-sm mb-3">
                  Payment Method
                </label>
                <div className="space-y-2">
                  {paymentMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setSelectedMethod(method.id)}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${
                        selectedMethod === method.id
                          ? "bg-emerald-500/10 border-emerald-500/50"
                          : "bg-slate-800/30 border-slate-700 hover:border-slate-600"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            selectedMethod === method.id
                              ? "bg-emerald-500/20 text-emerald-400"
                              : "bg-slate-700 text-slate-400"
                          }`}
                        >
                          <method.icon className="w-5 h-5" />
                        </div>
                        <div className="text-left">
                          <p className="font-medium text-white">{method.name}</p>
                          <p className="text-xs text-slate-400">
                            Fee: {method.fee} • {method.time}
                          </p>
                        </div>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full border-2 ${
                          selectedMethod === method.id
                            ? "border-emerald-500 bg-emerald-500"
                            : "border-slate-600"
                        }`}
                      >
                        {selectedMethod === method.id && (
                          <div className="w-full h-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full" />
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Continue Button */}
              <button
                onClick={() => setStep(2)}
                disabled={!amount || parseFloat(amount) <= 0}
                className="w-full py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 disabled:from-slate-700 disabled:to-slate-700 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-all"
              >
                Continue
              </button>
            </>
          )}

          {step === 2 && (
            <>
              {/* Confirmation */}
              <div className="text-center mb-6">
                <p className="text-slate-400 mb-2">You are depositing</p>
                <p className="text-4xl font-bold text-white mb-1">
                  ${parseFloat(amount).toLocaleString()}
                </p>
                <p className="text-slate-400 text-sm">
                  via {paymentMethods.find((m) => m.id === selectedMethod)?.name}
                </p>
              </div>

              <div className="bg-slate-800/50 rounded-xl p-4 mb-6 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Amount</span>
                  <span className="text-white">${parseFloat(amount).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Fee</span>
                  <span className="text-white">
                    {selectedMethod === "card"
                      ? `$${(parseFloat(amount) * 0.025).toFixed(2)}`
                      : selectedMethod === "crypto"
                      ? "~$2.50"
                      : "$0.00"}
                  </span>
                </div>
                <div className="h-px bg-slate-700" />
                <div className="flex justify-between">
                  <span className="text-slate-400">Total</span>
                  <span className="text-lg font-bold text-emerald-400">
                    $
                    {(
                      parseFloat(amount) +
                      (selectedMethod === "card" ? parseFloat(amount) * 0.025 : selectedMethod === "crypto" ? 2.5 : 0)
                    ).toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-semibold transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={handleDeposit}
                  disabled={isProcessing}
                  className="flex-1 py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    "Confirm Deposit"
                  )}
                </button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              {/* Success */}
              <div className="text-center py-6">
                <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-10 h-10 text-emerald-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Deposit Successful!
                </h3>
                <p className="text-slate-400 mb-2">
                  ${parseFloat(amount).toLocaleString()} has been added to your account
                </p>
                <p className="text-sm text-slate-500">
                  Transaction ID: TXN{Date.now().toString().slice(-8)}
                </p>
              </div>

              <button
                onClick={resetAndClose}
                className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold transition-colors"
              >
                Done
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
