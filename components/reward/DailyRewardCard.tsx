"use client";

import { useCoinStore } from "@/store/coinStore";
import { useStreakStore } from "@/store/streakStore";

const rewards = [20, 30, 40, 50, 75, 100, 150];

export default function DailyRewardCard() {
  const { streak, claimDailyReward, lastRewardClaim } = useStreakStore();

  const { addCoins } = useCoinStore();

  const claimedToday =
    lastRewardClaim === new Date().toISOString().split("T")[0];

  const reward = rewards[Math.min(streak, 6)];

  const handleClaim = () => {
    const success = claimDailyReward();

    if (!success) return;

    addCoins(reward);
  };

  return (
    <div className="rounded-3xl border border-yellow-500/20 bg-[#111111] p-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs text-gray-500">DAILY REWARD</div>

          <div className="mt-1 text-2xl font-black">🎁 {reward} Coins</div>
        </div>

        <div className="text-4xl">🪙</div>
      </div>

      <div className="mt-4 flex gap-1">
        {rewards.map((_, index) => (
          <div
            key={index}
            className={`h-2 flex-1 rounded-full ${
              index < streak ? "bg-yellow-400" : "bg-white/10"
            }`}
          />
        ))}
      </div>

      <button
        onClick={handleClaim}
        disabled={claimedToday}
        className="mt-4 h-12 w-full rounded-2xl bg-[#FF9933] font-bold text-black disabled:opacity-40"
      >
        {claimedToday ? "Claimed Today" : "Claim Reward"}
      </button>
    </div>
  );
}
