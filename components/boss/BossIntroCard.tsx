"use client";

import { MathBoss } from "@/data/worlds/mathBosses";

interface BossIntroCardProps {
  boss: MathBoss;
}

export default function BossIntroCard({ boss }: BossIntroCardProps) {
  return (
    <div className="rounded-3xl border border-[#FF9933]/30 bg-[#111111] p-6">
      <div className="text-6xl">{boss.emoji}</div>

      <div className="mt-4 text-xs uppercase tracking-[0.3em] text-[#38BDF8]">
        {boss.type}
      </div>

      <h2 className="mt-2 text-3xl font-black">{boss.name}</h2>

      <div className="mt-2 text-[#FF9933]">{boss.title}</div>

      <p className="mt-4 text-sm text-gray-400">{boss.description}</p>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-black p-4 text-center">
          <div className="text-xs text-gray-500">BONUS XP</div>

          <div className="mt-1 font-black text-[#38BDF8]">+{boss.rewardXp}</div>
        </div>

        <div className="rounded-2xl bg-black p-4 text-center">
          <div className="text-xs text-gray-500">BONUS COINS</div>

          <div className="mt-1 font-black text-[#FF9933]">
            +{boss.rewardCoins}
          </div>
        </div>
      </div>
    </div>
  );
}
