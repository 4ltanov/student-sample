"use client";

import { useState } from "react";
import { X, ArrowUpRight, Building2, Bitcoin, AlertTriangle } from "lucide-react";

interface WithdrawModalProps {
  isOpen: boolean;
  onClose: () => void;
  onWithdraw: (amount: number, method: string) => void;
  balance: number;
}

const withdrawMethods = [
  { id: "bank", name: "Bank Transfer", icon: Building2, fee: "$5.00", time: "1-3 days", minAmount: 50 },
  { id: "crypto", name: "Crypto Wallet", icon: Bitcoin, fee: "Network fee", time: "10-60 min", minAmount: 10 },
];

export default function WithdrawModal({ isOpen, onClose, onWithdraw, balance }: WithdrawModalProps) {
  const [amount, setAmount] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("bank");
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [bankDetails, setBankDetails] = useState({ accountName: "", accountNumber: "", routingNumber: "" });
  const [cryptoAddress, setCryptoAddress] = useState("");

  const currentMethod = withdrawMethods.find((m) => m.id === selectedMethod);
  const numAmount = parseFloat(amount) || 0;
  const fee = selectedMethod === "bank" ? 5 : 2.5;
  const totalReceive = Math.max(0, numAmount - fee);

  const canProceed = numAmount >= (currentMethod?.minAmount || 0) && numAmount <= balance;

  const handleWithdraw = async () => {
    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    onWithdraw(numAmount, selectedMethod);
    setIsProcessing(false);
    setStep(3);
  };

  const resetAndClose = () => {
    setAmount("");
    setSelectedMethod("bank");
    setStep(1);
    setBankDetails({ accountName: "", accountNumber: "", routingNumber: "" });
    setCryptoAddress("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={resetAndClose} />

      <div className="relative bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md mx-4 overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800 sticky top-0 bg-slate-900 z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center">
              <ArrowUpRight className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Withdraw Funds</h2>
              <p className="text-sm text-slate-400">Available: ${balance.toLocaleString()}</p>
            </div>
          </div>
          <button onClick={resetAndClose} className="text-slate-400 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {step === 1 && (
            <>
              {/* Amount */}
              <div className="mb-6">
                <label className="block text-slate-400 text-sm mb-2">Withdraw Amount</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-slate-400">$</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    max={balance}
                    className="w-full pl-10 pr-4 py-4 bg-slate-800/50 border border-slate-700 rounded-xl text-2xl font-bold text-white placeholder:text-slate-600 focus:outline-none focus:border-orange-500/50"
                  />
                </div>
                <div className="flex justify-between mt-2 text-sm">
                  <span className="text-slate-400">Min: ${currentMethod?.minAmount}</span>
                  <button
                    onClick={() => setAmount(balance.toString())}
                    className="text-orange-400 hover:text-orange-300"
                  >
                    Max: ${balance.toLocaleString()}
                  </button>
                </div>
              </div>

              {/* Warning if exceeds balance */}
              {numAmount > balance && (
                <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-xl flex items-center gap-2 text-red-400">
                  <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">Amount exceeds available balance</span>
                </div>
              )}

              {/* Method Selection */}
              <div className="mb-6">
                <label className="block text-slate-400 text-sm mb-3">Withdraw To</label>
                <div className="space-y-2">
                  {withdrawMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setSelectedMethod(method.id)}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${
                        selectedMethod === method.id
                          ? "bg-orange-500/10 border-orange-500/50"
                          : "bg-slate-800/30 border-slate-700 hover:border-slate-600"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          selectedMethod === method.id ? "bg-orange-500/20 text-orange-400" : "bg-slate-700 text-slate-400"
                        }`}>
                          <method.icon className="w-5 h-5" />
                        </div>
                        <div className="text-left">
                          <p className="font-medium text-white">{method.name}</p>
                          <p className="text-xs text-slate-400">Fee: {method.fee} • {method.time}</p>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 ${
                        selectedMethod === method.id ? "border-orange-500 bg-orange-500" : "border-slate-600"
                      }`}>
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

              {/* Destination Details */}
              {selectedMethod === "bank" && (
                <div className="mb-6 space-y-4">
                  <div>
                    <label className="block text-slate-400 text-sm mb-2">Account Holder Name</label>
                    <input
                      type="text"
                      value={bankDetails.accountName}
                      onChange={(e) => setBankDetails({ ...bankDetails, accountName: e.target.value })}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500/50"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-sm mb-2">Account Number</label>
                    <input
                      type="text"
                      value={bankDetails.accountNumber}
                      onChange={(e) => setBankDetails({ ...bankDetails, accountNumber: e.target.value })}
                      placeholder="1234567890"
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500/50"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-sm mb-2">Routing Number</label>
                    <input
                      type="text"
                      value={bankDetails.routingNumber}
                      onChange={(e) => setBankDetails({ ...bankDetails, routingNumber: e.target.value })}
                      placeholder="021000021"
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500/50"
                    />
                  </div>
                </div>
              )}

              {selectedMethod === "crypto" && (
                <div className="mb-6">
                  <label className="block text-slate-400 text-sm mb-2">Wallet Address</label>
                  <input
                    type="text"
                    value={cryptoAddress}
                    onChange={(e) => setCryptoAddress(e.target.value)}
                    placeholder="0x..."
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500/50 font-mono text-sm"
                  />
                </div>
              )}

              <button
                onClick={() => setStep(2)}
                disabled={!canProceed}
                className="w-full py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 disabled:from-slate-700 disabled:to-slate-700 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-all"
              >
                Continue
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <div className="text-center mb-6">
                <p className="text-slate-400 mb-2">You will receive</p>
                <p className="text-4xl font-bold text-white mb-1">${totalReceive.toLocaleString()}</p>
                <p className="text-slate-400 text-sm">via {currentMethod?.name}</p>
              </div>

              <div className="bg-slate-800/50 rounded-xl p-4 mb-6 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Withdraw Amount</span>
                  <span className="text-white">${numAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Fee</span>
                  <span className="text-red-400">-${fee.toFixed(2)}</span>
                </div>
                <div className="h-px bg-slate-700" />
                <div className="flex justify-between">
                  <span className="text-slate-400">You Receive</span>
                  <span className="text-lg font-bold text-orange-400">${totalReceive.toLocaleString()}</span>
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
                  onClick={handleWithdraw}
                  disabled={isProcessing}
                  className="flex-1 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    "Confirm Withdraw"
                  )}
                </button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div className="text-center py-6">
                <div className="w-20 h-20 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Withdrawal Initiated!</h3>
                <p className="text-slate-400 mb-2">${totalReceive.toLocaleString()} is on its way</p>
                <p className="text-sm text-slate-500">Expected: {currentMethod?.time}</p>
              </div>
              <button
                onClick={resetAndClose}
                className="w-full py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-semibold transition-colors"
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
