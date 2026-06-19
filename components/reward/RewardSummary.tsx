"use client";

interface RewardSummaryProps {
  xp: number;
  coins: number;
}

export default function RewardSummary({ xp, coins }: RewardSummaryProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#111111] p-5">
      <div className="text-sm text-gray-500">Rewards Earned</div>

      <div className="mt-4 flex items-center justify-between">
        <span>XP</span>

        <span className="font-black text-[#38BDF8]">+{xp}</span>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span>Coins</span>

        <span className="font-black text-[#FF9933]">+{coins}</span>
      </div>
    </div>
  );
}
