"use client";

import { useCoinStore } from "@/store/coinStore";

export default function CoinBadge() {
  const { coins } = useCoinStore();

  return (
    <div className="flex items-center gap-2 rounded-2xl bg-[#111111] px-4 py-2">
      <span>🪙</span>

      <span className="font-bold text-[#FF9933]">{coins}</span>
    </div>
  );
}
