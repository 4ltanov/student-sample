"use client";

import { useEffect, useRef } from "react";

const tickerData = [
  { symbol: "BTC", name: "Bitcoin", price: "$68,328.38", change: "-1.85%", negative: true },
  { symbol: "ETH", name: "Ethereum", price: "$2,088.29", change: "-2.94%", negative: true },
  { symbol: "BNB", name: "BNB", price: "$596.85", change: "-1.39%", negative: true },
  { symbol: "SOL", name: "Solana", price: "$79.16", change: "-3.98%", negative: true },
  { symbol: "XRP", name: "XRP", price: "$1.30", change: "-3.39%", negative: true },
  { symbol: "ADA", name: "Cardano", price: "$0.2420", change: "-5.34%", negative: true },
  { symbol: "DOGE", name: "Dogecoin", price: "$0.0904", change: "-2.84%", negative: true },
  { symbol: "AVAX", name: "Avalanche", price: "$8.60", change: "-8.98%", negative: true },
  { symbol: "LTC", name: "Litecoin", price: "$53.15", change: "-2.22%", negative: true },
  { symbol: "LINK", name: "Chainlink", price: "$8.68", change: "-3.98%", negative: true },
  { symbol: "DOT", name: "Polkadot", price: "$1.23", change: "-5.59%", negative: true },
  { symbol: "MATIC", name: "Polygon", price: "$0.1995", change: "+0.50%", negative: false },
];

export default function MarketTicker() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let animationId: number;
    let position = 0;

    const animate = () => {
      position -= 0.5;
      const firstHalf = el.scrollWidth / 2;
      if (Math.abs(position) >= firstHalf) {
        position = 0;
      }
      el.style.transform = `translateX(${position}px)`;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, []);

  const items = [...tickerData, ...tickerData];

  return (
    <div className="w-full bg-slate-900/80 border-b border-slate-800 overflow-hidden">
      <div ref={scrollRef} className="flex items-center gap-6 py-2 px-4 whitespace-nowrap w-max">
        {items.map((coin, i) => (
          <div key={`${coin.symbol}-${i}`} className="flex items-center gap-2 text-sm">
            <img
              src={`https://cdn.jsdelivr.net/npm/cryptocurrency-icons@0.18.1/svg/color/${coin.symbol.toLowerCase()}.svg`}
              alt={coin.symbol}
              className="w-5 h-5"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
            <span className="text-white font-medium">{coin.symbol}</span>
            <span className="text-slate-400">{coin.price}</span>
            <span className={coin.negative ? "text-red-400" : "text-emerald-400"}>
              {coin.change}
            </span>
            {i < items.length - 1 && <span className="text-slate-700 ml-2">|</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
