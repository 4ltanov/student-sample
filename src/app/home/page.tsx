"use client";

import { useState } from "react";
import {
  TrendingUp,
  Shield,
  Zap,
  LineChart,
  Users,
  ArrowRight,
  Menu,
  X,
  ChevronRight,
  Star,
  CheckCircle,
  Mail,
  MapPin,
  Phone,
  Clock,
  Bot,
  Globe,
  Award,
  Sparkles,
  Send,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const features = [
  {
    icon: <LineChart className="w-6 h-6" />,
    title: "Advanced Analytics",
    description: "Real-time market data and comprehensive portfolio tracking with beautiful charts.",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Bank-Grade Security",
    description: "Your assets are protected with industry-leading security protocols and encryption.",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Lightning Fast",
    description: "Execute trades in milliseconds with our high-performance trading engine.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "24/7 Support",
    description: "Our expert support team is available around the clock to assist you.",
  },
];

const stats = [
  { value: "$2.5B+", label: "Trading Volume" },
  { value: "500K+", label: "Active Users" },
  { value: "150+", label: "Countries" },
  { value: "99.9%", label: "Uptime" },
];

const testimonials = [
  {
    name: "Harry Hays Powell",
    role: "Certified Bitcoin Professional",
    content: "InvestproX has completely transformed my trading experience. Being a certified professional, I can confidently say the analytics and AI tools are best-in-class. My portfolio grew 340% in just 3 months!",
    rating: 5,
    image: "/7f3a7557-25d2-4215-8c66-5f70c805693e.jpeg",
    earned: "+$45,200",
  },
  {
    name: "Lake Erie Investment Group",
    role: "Institutional Partner",
    content: "We chose InvestproX for our investment operations and it has exceeded all expectations. The platform handles our $400K+ portfolio effortlessly with real-time insights and rock-solid security.",
    rating: 5,
    image: "/photo_2026-04-07_08-03-15.jpg",
    earned: "+$128,000",
  },
  {
    name: "Michael Chen",
    role: "Crypto Investor · Singapore",
    content: "Started with the Starter Bot, reinvested profits, and now I'm running the Elite plan. The compounding feature is a game changer. This platform completely changed my financial situation.",
    rating: 5,
    image: null,
    earned: "+$31,200",
  },
];

const partners = [
  { name: "BTC", icon: "btc" },
  { name: "ETH", icon: "eth" },
  { name: "BNB", icon: "bnb" },
  { name: "SOL", icon: "sol" },
  { name: "XRP", icon: "xrp" },
  { name: "ADA", icon: "ada" },
  { name: "DOGE", icon: "doge" },
  { name: "DOT", icon: "dot" },
  { name: "LTC", icon: "ltc" },
  { name: "LINK", icon: "link" },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "Free",
    description: "Perfect for beginners",
    features: ["Basic portfolio tracking", "Market data (15 min delay)", "5 price alerts", "Email support"],
  },
  {
    name: "Pro",
    price: "$19",
    period: "/month",
    description: "For serious traders",
    features: ["Real-time market data", "Advanced analytics", "Unlimited price alerts", "Priority support", "API access"],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "/month",
    description: "For institutions",
    features: ["Everything in Pro", "Dedicated account manager", "Custom integrations", "SLA guarantee", "White-label options"],
  },
];

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <Link href="/home" className="flex items-center gap-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-slate-900" />
              </div>
              <span className="text-xl sm:text-2xl font-bold text-white">
                Investpro<span className="text-emerald-400">X</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-slate-300 hover:text-white transition-colors">Features</a>
              <a href="#pricing" className="text-slate-300 hover:text-white transition-colors">Pricing</a>
              <a href="#testimonials" className="text-slate-300 hover:text-white transition-colors">Testimonials</a>
              <a href="#contact" className="text-slate-300 hover:text-white transition-colors">Contact</a>
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-4">
              <Link href="/login" className="text-slate-300 hover:text-white transition-colors font-medium">
                Sign In
              </Link>
              <Link
                href="/login"
                className="px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white rounded-xl font-medium transition-all"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-400 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800">
            <div className="px-4 py-4 space-y-4">
              <a href="#features" className="block text-slate-300 hover:text-white transition-colors">Features</a>
              <a href="#pricing" className="block text-slate-300 hover:text-white transition-colors">Pricing</a>
              <a href="#testimonials" className="block text-slate-300 hover:text-white transition-colors">Testimonials</a>
              <a href="#contact" className="block text-slate-300 hover:text-white transition-colors">Contact</a>
              <div className="pt-4 border-t border-slate-800 space-y-3">
                <Link href="/login" className="block text-center py-2.5 text-slate-300 hover:text-white transition-colors font-medium">
                  Sign In
                </Link>
                <Link
                  href="/login"
                  className="block text-center px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-xl font-medium"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-24 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-6 sm:mb-8">
              <span className="text-emerald-400 text-sm font-medium">🚀 New: AI-Powered Trading Insights</span>
              <ChevronRight className="w-4 h-4 text-emerald-400" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight">
              Trade Smarter with{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                InvestproX
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-400 mb-8 sm:mb-10 max-w-2xl mx-auto">
              The all-in-one investment platform for stocks, crypto, and more. 
              Advanced analytics, real-time data, and seamless trading.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/login"
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2"
              >
                Start Trading Free
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="#features"
                className="w-full sm:w-auto px-8 py-4 bg-slate-800/50 hover:bg-slate-800 text-white rounded-xl font-semibold text-lg transition-all border border-slate-700"
              >
                Learn More
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-8">
              {/* Trustpilot */}
              <a href="https://www.trustpilot.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900/60 border border-slate-800 rounded-xl hover:border-emerald-500/30 transition-all">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" fill="#00B67A"/>
                </svg>
                <div className="text-left">
                  <p className="text-white text-xs font-bold leading-tight">Trustpilot</p>
                  <div className="flex items-center gap-1">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-3 h-3" viewBox="0 0 24 24" fill="#00B67A"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                      ))}
                    </div>
                    <span className="text-slate-400 text-xs">4.9/5</span>
                  </div>
                </div>
              </a>

              {/* SiteJabber */}
              <a href="https://www.sitejabber.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900/60 border border-slate-800 rounded-xl hover:border-orange-500/30 transition-all">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" fill="#FF6F1A"/>
                  <path d="M12 6l1.5 3.5H17l-2.8 2.2 1 3.5L12 13l-3.2 2.2 1-3.5L7 9.5h3.5z" fill="white"/>
                </svg>
                <div className="text-left">
                  <p className="text-white text-xs font-bold leading-tight">SiteJabber</p>
                  <div className="flex items-center gap-1">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-3 h-3" viewBox="0 0 24 24" fill="#FF6F1A"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                      ))}
                    </div>
                    <span className="text-slate-400 text-xs">4.8/5</span>
                  </div>
                </div>
              </a>

              {/* Reviews.io */}
              <a href="https://www.reviews.io" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900/60 border border-slate-800 rounded-xl hover:border-cyan-500/30 transition-all">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="2" width="20" height="20" rx="4" fill="#5B2D8E"/>
                  <path d="M12 7l1.2 2.8H16l-2.3 1.8.8 2.8L12 12.6l-2.5 1.8.8-2.8L8 9.8h2.8z" fill="white"/>
                </svg>
                <div className="text-left">
                  <p className="text-white text-xs font-bold leading-tight">Reviews.io</p>
                  <div className="flex items-center gap-1">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-3 h-3" viewBox="0 0 24 24" fill="#5B2D8E"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                      ))}
                    </div>
                    <span className="text-slate-400 text-xs">4.9/5</span>
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Hero Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 mt-16 sm:mt-24">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center p-4 sm:p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
                <p className="text-2xl sm:text-4xl font-bold text-white">{stat.value}</p>
                <p className="text-slate-400 text-sm sm:text-base mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Everything You Need to{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Succeed
              </span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Powerful tools designed for both beginners and professional traders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-6 sm:p-8 bg-slate-900/50 border border-slate-800 rounded-2xl hover:border-emerald-500/50 transition-all group"
              >
                <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Simple,{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Transparent
              </span>{" "}
              Pricing
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Choose the plan that fits your trading needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`relative p-6 sm:p-8 rounded-2xl border ${
                  plan.popular
                    ? "bg-gradient-to-b from-emerald-500/10 to-transparent border-emerald-500/50"
                    : "bg-slate-900/50 border-slate-800"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-emerald-500 rounded-full text-sm font-medium text-white">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                <p className="text-slate-400 text-sm mt-1">{plan.description}</p>
                <div className="mt-4 mb-6">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  {plan.period && <span className="text-slate-400">{plan.period}</span>}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-slate-300">
                      <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/login"
                  className={`block text-center py-3 rounded-xl font-medium transition-all ${
                    plan.popular
                      ? "bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white"
                      : "bg-slate-800 hover:bg-slate-700 text-white"
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Trusted by{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Traders Worldwide
              </span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Join thousands of satisfied traders who have transformed their investment journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="p-6 sm:p-8 bg-slate-900/50 border border-slate-800 rounded-2xl hover:border-emerald-500/30 transition-all"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-300 mb-6 leading-relaxed">&quot;{testimonial.content}&quot;</p>

                {/* Testimonial Image */}
                {testimonial.image && (
                  <div className="mb-4 rounded-xl overflow-hidden border border-slate-700">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      width={400}
                      height={250}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {testimonial.image ? (
                      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-emerald-500/30">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          width={40}
                          height={40}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {testimonial.name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-white">{testimonial.name}</p>
                      <p className="text-slate-400 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                  {testimonial.earned && (
                    <span className="text-emerald-400 font-bold text-sm bg-emerald-500/10 px-3 py-1 rounded-lg">
                      {testimonial.earned}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Cryptos Marquee */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">Trade 50+ Cryptocurrencies</h3>
            <p className="text-slate-400">All from a single unified dashboard</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {partners.map((coin) => (
              <div
                key={coin.name}
                className="flex items-center gap-2 px-4 py-3 bg-slate-900/50 border border-slate-800 rounded-xl hover:border-emerald-500/30 transition-all"
              >
                <img
                  src={`https://cdn.jsdelivr.net/npm/cryptocurrency-icons@0.18.1/svg/color/${coin.icon}.svg`}
                  alt={coin.name}
                  className="w-7 h-7"
                />
                <span className="text-white font-medium">{coin.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - Extra Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full mb-6">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span className="text-purple-400 text-sm font-medium">AI-Powered Platform</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 leading-tight">
                Neural Intelligence,{" "}
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Unmatched Returns
                </span>
              </h2>
              <p className="text-slate-400 text-lg mb-8">
                Our quantum-optimized AI bots analyze 1,200+ market signals per second to execute perfect trades — 24 hours a day, 7 days a week.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Bot, text: "AI bots trading 24/7 across 50+ exchanges" },
                  { icon: Shield, text: "AES-256 encryption & cold-wallet storage" },
                  { icon: Globe, text: "Available in 120+ countries worldwide" },
                  { icon: Award, text: "98.4% win rate with neural intelligence" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-emerald-400" />
                    </div>
                    <span className="text-slate-300">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-emerald-500/20 to-emerald-600/5 border border-emerald-500/20 rounded-2xl p-6">
                  <p className="text-3xl font-bold text-white">$2.4B+</p>
                  <p className="text-slate-400 text-sm mt-1">Volume Traded</p>
                </div>
                <div className="bg-gradient-to-br from-cyan-500/20 to-cyan-600/5 border border-cyan-500/20 rounded-2xl p-6">
                  <p className="text-3xl font-bold text-white">48K+</p>
                  <p className="text-slate-400 text-sm mt-1">Active Traders</p>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/5 border border-purple-500/20 rounded-2xl p-6">
                  <p className="text-3xl font-bold text-white">94.7%</p>
                  <p className="text-slate-400 text-sm mt-1">Win Rate</p>
                </div>
                <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/5 border border-orange-500/20 rounded-2xl p-6">
                  <p className="text-3xl font-bold text-white">$18.2M+</p>
                  <p className="text-slate-400 text-sm mt-1">Profits Paid</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Up and Running in{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                5 Minutes
              </span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Three simple steps to automated profits.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Create Your Account", desc: "Sign up in 2 minutes. Complete quick verification to unlock full access to all trading features.", emoji: "👤" },
              { step: "02", title: "Deposit & Activate Bot", desc: "Fund your account with crypto or fiat. Choose your AI bot plan and activate it with a single click.", emoji: "💰" },
              { step: "03", title: "Earn Weekly Profits", desc: "Watch your balance grow every week. Withdraw anytime or compound to accelerate your returns.", emoji: "📈" },
            ].map((item) => (
              <div key={item.step} className="relative text-center">
                <div className="text-6xl mb-4">{item.emoji}</div>
                <div className="absolute top-0 right-4 text-6xl font-bold text-slate-800/50">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Reviews Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-4">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-400 text-sm font-medium">VERIFIED & LICENSED</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Rated{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Excellent
              </span>{" "}
              Everywhere
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Independently verified by the world{"'"}s most trusted review platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Trustpilot Card */}
            <a href="https://www.trustpilot.com" target="_blank" rel="noopener noreferrer" className="group bg-slate-900/50 border border-slate-800 rounded-2xl p-6 sm:p-8 hover:border-emerald-500/30 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" fill="#00B67A"/>
                </svg>
                <div>
                  <h3 className="text-xl font-bold text-white">Trustpilot</h3>
                  <p className="text-xs text-slate-400">Verified Company Profile</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-7 h-7 bg-[#00B67A] flex items-center justify-center">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="white"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-bold text-white">4.9</span>
                <span className="text-slate-400 text-sm">out of 5</span>
              </div>
              <p className="text-slate-400 text-sm mb-3">Based on <span className="text-white font-medium">2,847</span> reviews</p>
              <div className="bg-slate-800/50 rounded-xl p-3 text-xs text-slate-400">
                <span className="text-emerald-400 font-medium">✓ Verified</span> — TrustScore: Excellent
              </div>
            </a>

            {/* SiteJabber Card */}
            <a href="https://www.sitejabber.com" target="_blank" rel="noopener noreferrer" className="group bg-slate-900/50 border border-slate-800 rounded-2xl p-6 sm:p-8 hover:border-orange-500/30 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" fill="#FF6F1A"/>
                  <path d="M12 6l1.5 3.5H17l-2.8 2.2 1 3.5L12 13l-3.2 2.2 1-3.5L7 9.5h3.5z" fill="white"/>
                </svg>
                <div>
                  <h3 className="text-xl font-bold text-white">SiteJabber</h3>
                  <p className="text-xs text-slate-400">Consumer Reviews</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-7 h-7 bg-[#FF6F1A] rounded flex items-center justify-center">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="white"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-bold text-white">4.8</span>
                <span className="text-slate-400 text-sm">out of 5</span>
              </div>
              <p className="text-slate-400 text-sm mb-3">Based on <span className="text-white font-medium">1,923</span> reviews</p>
              <div className="bg-slate-800/50 rounded-xl p-3 text-xs text-slate-400">
                <span className="text-orange-400 font-medium">✓ Verified</span> — Rating: Excellent Service
              </div>
            </a>

            {/* Reviews.io Card */}
            <a href="https://www.reviews.io" target="_blank" rel="noopener noreferrer" className="group bg-slate-900/50 border border-slate-800 rounded-2xl p-6 sm:p-8 hover:border-purple-500/30 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="2" width="20" height="20" rx="4" fill="#5B2D8E"/>
                  <path d="M12 7l1.2 2.8H16l-2.3 1.8.8 2.8L12 12.6l-2.5 1.8.8-2.8L8 9.8h2.8z" fill="white"/>
                </svg>
                <div>
                  <h3 className="text-xl font-bold text-white">Reviews.io</h3>
                  <p className="text-xs text-slate-400">Independent Platform</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-7 h-7 bg-[#5B2D8E] rounded flex items-center justify-center">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="white"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-bold text-white">4.9</span>
                <span className="text-slate-400 text-sm">out of 5</span>
              </div>
              <p className="text-slate-400 text-sm mb-3">Based on <span className="text-white font-medium">3,156</span> reviews</p>
              <div className="bg-slate-800/50 rounded-xl p-3 text-xs text-slate-400">
                <span className="text-purple-400 font-medium">✓ Verified</span> — Independently Collected Reviews
              </div>
            </a>
          </div>

          {/* License Info */}
          <div className="mt-12 bg-gradient-to-r from-emerald-500/5 to-cyan-500/5 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
              <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center shrink-0">
                <Shield className="w-8 h-8 text-emerald-400" />
              </div>
              <div className="text-center md:text-left flex-1">
                <h3 className="text-lg font-bold text-white mb-1">Licensed & Regulated Platform</h3>
                <p className="text-slate-400 text-sm">
                  InvestproX operates under strict regulatory compliance. All reviews are independently verified and collected by third-party platforms. 
                  We maintain the highest standards of transparency and security for our users.
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <div className="text-center px-4 py-2 bg-slate-900/60 rounded-xl">
                  <p className="text-white font-bold text-lg">7,926</p>
                  <p className="text-xs text-slate-400">Total Reviews</p>
                </div>
                <div className="text-center px-4 py-2 bg-slate-900/60 rounded-xl">
                  <p className="text-white font-bold text-lg">4.9</p>
                  <p className="text-xs text-slate-400">Avg Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Reviews Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-4">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-400 text-sm font-medium">VERIFIED & LICENSED</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Rated{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Excellent
              </span>{" "}
              Everywhere
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Independently verified by the world{"'"}s most trusted review platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Trustpilot Card */}
            <a href="https://www.trustpilot.com" target="_blank" rel="noopener noreferrer" className="group bg-slate-900/50 border border-slate-800 rounded-2xl p-6 sm:p-8 hover:border-emerald-500/30 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" fill="#00B67A"/>
                </svg>
                <div>
                  <h3 className="text-xl font-bold text-white">Trustpilot</h3>
                  <p className="text-xs text-slate-400">Verified Company Profile</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-7 h-7 bg-[#00B67A] flex items-center justify-center">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="white"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-bold text-white">4.9</span>
                <span className="text-slate-400 text-sm">out of 5</span>
              </div>
              <p className="text-slate-400 text-sm mb-3">Based on <span className="text-white font-medium">2,847</span> reviews</p>
              <div className="bg-slate-800/50 rounded-xl p-3 text-xs text-slate-400">
                <span className="text-emerald-400 font-medium">✓ Verified</span> — TrustScore: Excellent
              </div>
            </a>

            {/* SiteJabber Card */}
            <a href="https://www.sitejabber.com" target="_blank" rel="noopener noreferrer" className="group bg-slate-900/50 border border-slate-800 rounded-2xl p-6 sm:p-8 hover:border-orange-500/30 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" fill="#FF6F1A"/>
                  <path d="M12 6l1.5 3.5H17l-2.8 2.2 1 3.5L12 13l-3.2 2.2 1-3.5L7 9.5h3.5z" fill="white"/>
                </svg>
                <div>
                  <h3 className="text-xl font-bold text-white">SiteJabber</h3>
                  <p className="text-xs text-slate-400">Consumer Reviews</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-7 h-7 bg-[#FF6F1A] rounded flex items-center justify-center">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="white"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-bold text-white">4.8</span>
                <span className="text-slate-400 text-sm">out of 5</span>
              </div>
              <p className="text-slate-400 text-sm mb-3">Based on <span className="text-white font-medium">1,923</span> reviews</p>
              <div className="bg-slate-800/50 rounded-xl p-3 text-xs text-slate-400">
                <span className="text-orange-400 font-medium">✓ Verified</span> — Rating: Excellent Service
              </div>
            </a>

            {/* Reviews.io Card */}
            <a href="https://www.reviews.io" target="_blank" rel="noopener noreferrer" className="group bg-slate-900/50 border border-slate-800 rounded-2xl p-6 sm:p-8 hover:border-purple-500/30 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="2" width="20" height="20" rx="4" fill="#5B2D8E"/>
                  <path d="M12 7l1.2 2.8H16l-2.3 1.8.8 2.8L12 12.6l-2.5 1.8.8-2.8L8 9.8h2.8z" fill="white"/>
                </svg>
                <div>
                  <h3 className="text-xl font-bold text-white">Reviews.io</h3>
                  <p className="text-xs text-slate-400">Independent Platform</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-7 h-7 bg-[#5B2D8E] rounded flex items-center justify-center">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="white"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-bold text-white">4.9</span>
                <span className="text-slate-400 text-sm">out of 5</span>
              </div>
              <p className="text-slate-400 text-sm mb-3">Based on <span className="text-white font-medium">3,156</span> reviews</p>
              <div className="bg-slate-800/50 rounded-xl p-3 text-xs text-slate-400">
                <span className="text-purple-400 font-medium">✓ Verified</span> — Independently Collected Reviews
              </div>
            </a>
          </div>

          {/* License Info */}
          <div className="mt-12 bg-gradient-to-r from-emerald-500/5 to-cyan-500/5 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
              <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center shrink-0">
                <Shield className="w-8 h-8 text-emerald-400" />
              </div>
              <div className="text-center md:text-left flex-1">
                <h3 className="text-lg font-bold text-white mb-1">Licensed & Regulated Platform</h3>
                <p className="text-slate-400 text-sm">
                  InvestproX operates under strict regulatory compliance. All reviews are independently verified and collected by third-party platforms. 
                  We maintain the highest standards of transparency and security for our users.
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <div className="text-center px-4 py-2 bg-slate-900/60 rounded-xl">
                  <p className="text-white font-bold text-lg">7,926</p>
                  <p className="text-xs text-slate-400">Total Reviews</p>
                </div>
                <div className="text-center px-4 py-2 bg-slate-900/60 rounded-xl">
                  <p className="text-white font-bold text-lg">4.9</p>
                  <p className="text-xs text-slate-400">Avg Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 rounded-3xl p-8 sm:p-12 lg:p-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
              Ready to Start Trading?
            </h2>
            <p className="text-lg sm:text-xl text-slate-300 mb-8">
              Join over 500,000 traders who trust InvestproX for their investment needs.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white rounded-xl font-semibold text-lg transition-all"
              >
                Create Free Account
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/plans"
                className="inline-flex items-center gap-2 px-8 py-4 bg-slate-800/50 hover:bg-slate-800 text-white rounded-xl font-semibold text-lg transition-all border border-slate-700"
              >
                View AI Bot Plans
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section id="contact" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Get in{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Touch
              </span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Have questions? Our team is here to help you 24/7.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 sm:p-8">
                <h3 className="text-xl font-bold text-white mb-6">Contact Information</h3>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">Email</p>
                      <a href="mailto:support@investprox.com" className="text-emerald-400 hover:text-emerald-300 transition-colors">
                        support@investprox.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">Support Hours</p>
                      <p className="text-slate-400">24/7 — We never sleep</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">Headquarters</p>
                      <p className="text-slate-400">Global — Serving 120+ countries</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-orange-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">Live Chat</p>
                      <p className="text-slate-400">Available on all pages</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 text-center">
                  <p className="text-2xl font-bold text-white">&lt;2h</p>
                  <p className="text-xs text-slate-400">Avg Response Time</p>
                </div>
                <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-2xl p-4 text-center">
                  <p className="text-2xl font-bold text-white">98%</p>
                  <p className="text-xs text-slate-400">Satisfaction Rate</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 sm:p-8">
              <h3 className="text-xl font-bold text-white mb-6">Send Us a Message</h3>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-400 text-sm mb-2">First Name</label>
                    <input
                      type="text"
                      placeholder="John"
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-sm mb-2">Last Name</label>
                    <input
                      type="text"
                      placeholder="Doe"
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-slate-400 text-sm mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-sm mb-2">Subject</label>
                  <select className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-emerald-500/50 transition-all">
                    <option value="">Select a topic</option>
                    <option value="general">General Inquiry</option>
                    <option value="support">Technical Support</option>
                    <option value="billing">Billing Question</option>
                    <option value="partnership">Partnership</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 text-sm mb-2">Message</label>
                  <textarea
                    rows={4}
                    placeholder="How can we help you?"
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50 transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-800 bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-slate-900" />
                </div>
                <span className="text-xl font-bold text-white">
                  Investpro<span className="text-emerald-400">X</span>
                </span>
              </div>
              <p className="text-slate-400 text-sm mb-4">
                The world{"'"}s most advanced AI trading ecosystem. Powered by neural networks and institutional-grade technology.
              </p>
              <a href="mailto:support@investprox.com" className="text-emerald-400 hover:text-emerald-300 text-sm transition-colors">
                support@investprox.com
              </a>
            </div>

            {/* Platform */}
            <div>
              <h4 className="text-white font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/plans" className="text-slate-400 hover:text-white transition-colors">AI Bots</Link></li>
                <li><Link href="/live-trades" className="text-slate-400 hover:text-white transition-colors">Live Trades</Link></li>
                <li><Link href="/dashboard" className="text-slate-400 hover:text-white transition-colors">Dashboard</Link></li>
                <li><Link href="/trading" className="text-slate-400 hover:text-white transition-colors">Trading</Link></li>
                <li><Link href="/loans" className="text-slate-400 hover:text-white transition-colors">Crypto Loans</Link></li>
              </ul>
            </div>

            {/* Account */}
            <div>
              <h4 className="text-white font-semibold mb-4">Account</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/register" className="text-slate-400 hover:text-white transition-colors">Sign Up</Link></li>
                <li><Link href="/login" className="text-slate-400 hover:text-white transition-colors">Sign In</Link></li>
                <li><Link href="/portfolio" className="text-slate-400 hover:text-white transition-colors">Portfolio</Link></li>
                <li><Link href="/wallet" className="text-slate-400 hover:text-white transition-colors">Wallet</Link></li>
                <li><Link href="/referral" className="text-slate-400 hover:text-white transition-colors">Referral Program</Link></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#contact" className="text-slate-400 hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8">
            {/* Review Badges in Footer */}
            <div className="flex flex-wrap items-center justify-center gap-6 mb-6">
              <a href="https://www.trustpilot.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" fill="#00B67A"/></svg>
                Trustpilot 4.9/5
              </a>
              <span className="text-slate-700">|</span>
              <a href="https://www.sitejabber.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#FF6F1A"/><path d="M12 6l1.5 3.5H17l-2.8 2.2 1 3.5L12 13l-3.2 2.2 1-3.5L7 9.5h3.5z" fill="white"/></svg>
                SiteJabber 4.8/5
              </a>
              <span className="text-slate-700">|</span>
              <a href="https://www.reviews.io" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="4" fill="#5B2D8E"/><path d="M12 7l1.2 2.8H16l-2.3 1.8.8 2.8L12 12.6l-2.5 1.8.8-2.8L8 9.8h2.8z" fill="white"/></svg>
                Reviews.io 4.9/5
              </a>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-slate-500 text-sm">
                © 2026 InvestproX. All rights reserved. Trading involves risk.
              </p>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                All systems operational
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
