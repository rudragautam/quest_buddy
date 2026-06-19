"use client";

import Link from "next/link";
import { useEffect } from "react";
import DailyRewardCard from "@/components/reward/DailyRewardCard";
import { useWorldStore } from "@/store/worldStore";
import { useStreakStore } from "@/store/streakStore";
import { useGameStore } from "@/store/gameStore";
import { useCoinStore } from "@/store/coinStore";

import StreakBanner from "@/components/reward/StreakBanner";

export default function PlayPage() {
  const { unlockedLevel } = useWorldStore();

  const { xp, level } = useGameStore();

  const { coins } = useCoinStore();

  const { initializeStreak } = useStreakStore();

  useEffect(() => {
    initializeStreak();
  }, [initializeStreak]);

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto w-full max-w-[430px] px-5 py-6">
        <div className="text-center">
          <div className="text-7xl">🦊</div>

          <h1 className="mt-4 text-4xl font-black">
            Quest<span className="text-[#FF9933]">Buddy</span>
          </h1>

          <p className="mt-2 text-gray-400">
            Continue your learning adventure.
          </p>
        </div>

        <div className="mt-6">
          <StreakBanner />
        </div>

        <div className="mt-4">
          <DailyRewardCard />
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          <div className="rounded-3xl border border-[#38BDF8]/20 bg-[#111111] p-4 text-center">
            <div className="text-xs text-gray-500">LEVEL</div>

            <div className="mt-2 text-3xl font-black text-[#38BDF8]">
              {level}
            </div>
          </div>

          <div className="rounded-3xl border border-[#FF9933]/20 bg-[#111111] p-4 text-center">
            <div className="text-xs text-gray-500">XP</div>

            <div className="mt-2 text-3xl font-black text-[#FF9933]">{xp}</div>
          </div>

          <div className="rounded-3xl border border-yellow-500/20 bg-[#111111] p-4 text-center">
            <div className="text-xs text-gray-500">COINS</div>

            <div className="mt-2 text-3xl font-black text-yellow-400">
              {coins}
            </div>
          </div>
        </div>

        <Link
          href={`/play/math/${Math.max(1, unlockedLevel)}`}
          className="mt-6 block rounded-3xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 p-5"
        >
          <div className="text-sm uppercase tracking-widest text-[#38BDF8]">
            Continue Journey
          </div>

          <div className="mt-2 text-3xl font-black">
            Level {Math.min(unlockedLevel, 20)}
          </div>

          <div className="mt-2 text-sm text-gray-400">
            Continue your current quest.
          </div>
        </Link>

        <div className="mt-6 space-y-4">
          <Link
            href="/play/math"
            className="flex items-center justify-between rounded-3xl border border-[#FF9933]/20 bg-[#111111] p-5"
          >
            <div>
              <div className="text-3xl">🗺️</div>

              <div className="mt-2 text-xl font-black">Worlds</div>
            </div>

            <div className="text-2xl">→</div>
          </Link>

          <Link
            href="/profile"
            className="flex items-center justify-between rounded-3xl border border-white/10 bg-[#111111] p-5"
          >
            <div>
              <div className="text-3xl">👤</div>

              <div className="mt-2 text-xl font-black">Profile</div>
            </div>

            <div className="text-2xl">→</div>
          </Link>

          <Link
            href="/leaderboard"
            className="flex items-center justify-between rounded-3xl border border-white/10 bg-[#111111] p-5"
          >
            <div>
              <div className="text-3xl">🏆</div>

              <div className="mt-2 text-xl font-black">Leaderboard</div>
            </div>

            <div className="text-2xl">→</div>
          </Link>

          <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-[#111111] p-5 opacity-70">
            <div>
              <div className="text-3xl">🎖️</div>

              <div className="mt-2 text-xl font-black">Achievements</div>
            </div>

            <div className="text-xs text-gray-500">Soon</div>
          </div>

          <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-[#111111] p-5 opacity-70">
            <div>
              <div className="text-3xl">⚙️</div>

              <div className="mt-2 text-xl font-black">Settings</div>
            </div>

            <div className="text-xs text-gray-500">Soon</div>
          </div>
        </div>
      </div>
    </main>
  );
}
