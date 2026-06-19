"use client";

import FoxAvatar from "@/components/common/FoxAvatar";

import { useGameStore } from "@/store/gameStore";
import { useCoinStore } from "@/store/coinStore";
import { useStreakStore } from "@/store/streakStore";
import { useWorldStore } from "@/store/worldStore";
import { useAchievementStore } from "@/store/achievementStore";

export default function ProfilePage() {
  const { xp, level } = useGameStore();

  const { coins } = useCoinStore();

  const { streak } = useStreakStore();

  const { unlockedLevel, stars } = useWorldStore();

  const { achievements } = useAchievementStore();

  const unlockedAchievements = achievements.filter(
    (achievement) => achievement.unlocked,
  ).length;

  const totalStars = Object.values(stars ?? {}).reduce(
    (sum, value) => sum + value,
    0,
  );

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto w-full max-w-[430px] px-5 py-6">
        <div className="text-center">
          <FoxAvatar />

          <h1 className="mt-5 text-4xl font-black">Quest Explorer</h1>

          <p className="mt-2 text-gray-400">Your learning journey stats</p>
        </div>

        <div className="mt-6 rounded-3xl border border-[#FF9933]/20 bg-[#111111] p-5">
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Current Level</span>

            <span className="text-2xl font-black text-[#38BDF8]">L{level}</span>
          </div>

          <div className="mt-4">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-gray-400">Total XP</span>

              <span className="font-bold text-[#FF9933]">{xp}</span>
            </div>

            <div className="h-3 rounded-full bg-black">
              <div
                className="h-3 rounded-full bg-[#38BDF8]"
                style={{
                  width: `${Math.min(xp % 100 || 0, 100)}%`,
                }}
              />
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4">
          <div className="rounded-3xl border border-white/10 bg-[#111111] p-5">
            <div className="text-3xl">🪙</div>

            <div className="mt-3 text-sm text-gray-400">Coins</div>

            <div className="mt-1 text-3xl font-black text-[#FF9933]">
              {coins}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#111111] p-5">
            <div className="text-3xl">🔥</div>

            <div className="mt-3 text-sm text-gray-400">Streak</div>

            <div className="mt-1 text-3xl font-black text-orange-400">
              {streak}
            </div>
          </div>
        </div>

        <div className="mt-5 rounded-3xl border border-white/10 bg-[#111111] p-5">
          <h2 className="text-lg font-bold">Progress Summary</h2>

          <div className="mt-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Highest Unlocked Level</span>

              <span className="font-bold text-green-400">{unlockedLevel}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-400">Total Stars</span>

              <span className="font-bold text-yellow-400">⭐ {totalStars}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-400">Achievements</span>

              <span className="font-bold text-[#38BDF8]">
                {unlockedAchievements}/{achievements.length}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 rounded-3xl border border-white/10 bg-[#111111] p-5">
          <h2 className="text-lg font-bold">Achievements</h2>

          <div className="mt-4 space-y-3">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`rounded-2xl border p-4 ${
                  achievement.unlocked
                    ? "border-[#FF9933]/30 bg-[#FF9933]/10"
                    : "border-white/10 bg-black/40 opacity-60"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{achievement.title}</span>

                  <span>{achievement.unlocked ? "🏆" : "🔒"}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
