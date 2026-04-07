"use client";

import { useState } from "react";
import Link from "next/link";
import { TrendingUp, Eye, EyeOff, User, Lock, ArrowRight, Github, Chrome } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Validate credentials
    if (email === "helena" && password === "newyork99") {
      localStorage.setItem("investprox_user", JSON.stringify({ username: "helena", loggedIn: true }));
      window.location.href = "/dashboard";
    } else {
      setError("Invalid username or password");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Left Side - Branding (Hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-900/20 p-12 flex-col justify-between relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
        </div>

        {/* Logo */}
        <div className="relative z-10">
          <Link href="/home" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-7 h-7 text-slate-900" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">InvestproX</h1>
              <p className="text-sm text-slate-400">Trading Platform</p>
            </div>
          </Link>
        </div>

        {/* Main Content */}
        <div className="relative z-10 space-y-6">
          <h2 className="text-4xl font-bold text-white leading-tight">
            Start your investment<br />journey today
          </h2>
          <p className="text-slate-400 text-lg max-w-md">
            Join thousands of traders who trust InvestproX for their investment needs. Trade stocks, crypto, and more with ease.
          </p>

          {/* Stats */}
          <div className="flex gap-8 pt-6">
            <div>
              <p className="text-3xl font-bold text-emerald-400">$2.5B+</p>
              <p className="text-slate-400 text-sm">Trading Volume</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-cyan-400">150K+</p>
              <p className="text-slate-400 text-sm">Active Users</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-purple-400">99.9%</p>
              <p className="text-slate-400 text-sm">Uptime</p>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="pt-8 mt-8 border-t border-slate-800/50">
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-4">Trusted & Verified By</p>
            <div className="flex flex-wrap gap-3">
              <a href="https://www.trustpilot.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-3 py-2 bg-slate-900/60 border border-slate-800 rounded-lg hover:border-emerald-500/30 transition-all">
                <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" fill="#00B67A"/></svg>
                <div>
                  <p className="text-white text-xs font-bold">Trustpilot</p>
                  <p className="text-slate-400 text-[10px]">4.9/5 · 2,847 reviews</p>
                </div>
              </a>
              <a href="https://www.sitejabber.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-3 py-2 bg-slate-900/60 border border-slate-800 rounded-lg hover:border-orange-500/30 transition-all">
                <svg className="w-5 h-5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#FF6F1A"/><path d="M12 6l1.5 3.5H17l-2.8 2.2 1 3.5L12 13l-3.2 2.2 1-3.5L7 9.5h3.5z" fill="white"/></svg>
                <div>
                  <p className="text-white text-xs font-bold">SiteJabber</p>
                  <p className="text-slate-400 text-[10px]">4.8/5 · 1,923 reviews</p>
                </div>
              </a>
              <a href="https://www.reviews.io" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-3 py-2 bg-slate-900/60 border border-slate-800 rounded-lg hover:border-purple-500/30 transition-all">
                <svg className="w-5 h-5" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="4" fill="#5B2D8E"/><path d="M12 7l1.2 2.8H16l-2.3 1.8.8 2.8L12 12.6l-2.5 1.8.8-2.8L8 9.8h2.8z" fill="white"/></svg>
                <div>
                  <p className="text-white text-xs font-bold">Reviews.io</p>
                  <p className="text-slate-400 text-[10px]">4.9/5 · 3,156 reviews</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Text */}
        <div className="relative z-10">
          <p className="text-slate-500 text-sm">
            © 2026 InvestproX. All rights reserved.
          </p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <Link href="/home" className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-7 h-7 text-slate-900" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">InvestproX</h1>
              <p className="text-sm text-slate-400">Trading Platform</p>
            </div>
          </Link>

          {/* Welcome Text */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Welcome back</h2>
            <p className="text-slate-400">
              Don&apos;t have an account?{" "}
              <Link href="/register" className="text-emerald-400 hover:text-emerald-300 font-medium">
                Sign up
              </Link>
            </p>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <button className="flex items-center justify-center gap-2 py-3 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 rounded-xl text-white font-medium transition-colors">
              <Chrome className="w-5 h-5" />
              <span className="hidden sm:inline">Google</span>
            </button>
            <button className="flex items-center justify-center gap-2 py-3 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 rounded-xl text-white font-medium transition-colors">
              <Github className="w-5 h-5" />
              <span className="hidden sm:inline">GitHub</span>
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-slate-800" />
            <span className="text-slate-500 text-sm">or continue with email</span>
            <div className="flex-1 h-px bg-slate-800" />
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Error Message */}
            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm text-center">
                {error}
              </div>
            )}

            {/* Username */}
            <div>
              <label className="block text-slate-400 text-sm mb-2">Username</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your username"
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-slate-400 text-sm mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-12 pr-12 py-3.5 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-emerald-500 focus:ring-emerald-500/50"
                />
                <span className="text-slate-400 text-sm">Remember me</span>
              </label>
              <Link href="/forgot-password" className="text-emerald-400 hover:text-emerald-300 text-sm font-medium">
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 disabled:from-slate-700 disabled:to-slate-700 text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          {/* Trust Badges Below Form */}
          <div className="mt-6 pt-6 border-t border-slate-800">
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <a href="https://www.trustpilot.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
                <svg className="w-4 h-4" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" fill="#00B67A"/></svg>
                <span className="text-slate-400 text-xs font-medium">Trustpilot</span>
                <span className="text-white text-xs font-bold">4.9/5</span>
              </a>
              <span className="text-slate-700">|</span>
              <a href="https://www.sitejabber.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
                <svg className="w-4 h-4" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#FF6F1A"/><path d="M12 6l1.5 3.5H17l-2.8 2.2 1 3.5L12 13l-3.2 2.2 1-3.5L7 9.5h3.5z" fill="white"/></svg>
                <span className="text-slate-400 text-xs font-medium">SiteJabber</span>
                <span className="text-white text-xs font-bold">4.8/5</span>
              </a>
              <span className="text-slate-700">|</span>
              <a href="https://www.reviews.io" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
                <svg className="w-4 h-4" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="4" fill="#5B2D8E"/><path d="M12 7l1.2 2.8H16l-2.3 1.8.8 2.8L12 12.6l-2.5 1.8.8-2.8L8 9.8h2.8z" fill="white"/></svg>
                <span className="text-slate-400 text-xs font-medium">Reviews.io</span>
                <span className="text-white text-xs font-bold">4.9/5</span>
              </a>
            </div>
          </div>

          {/* Register CTA */}
          <div className="mt-6 p-4 bg-gradient-to-r from-emerald-500/5 to-cyan-500/5 border border-slate-800 rounded-xl text-center">
            <p className="text-slate-400 text-sm mb-2">New to InvestproX?</p>
            <Link href="/register" className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white rounded-xl font-semibold text-sm transition-all">
              Create Free Account
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Stats */}
          <div className="lg:hidden mt-8 pt-8 border-t border-slate-800">
            <div className="flex justify-between text-center">
              <div>
                <p className="text-xl font-bold text-emerald-400">$2.5B+</p>
                <p className="text-slate-500 text-xs">Volume</p>
              </div>
              <div>
                <p className="text-xl font-bold text-cyan-400">150K+</p>
                <p className="text-slate-500 text-xs">Users</p>
              </div>
              <div>
                <p className="text-xl font-bold text-purple-400">99.9%</p>
                <p className="text-slate-500 text-xs">Uptime</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
