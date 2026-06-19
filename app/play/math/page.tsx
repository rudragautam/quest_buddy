"use client";

import Link from "next/link";

import { useWorldStore } from "@/store/worldStore";
import { useCoinStore } from "@/store/coinStore";
import { useStreakStore } from "@/store/streakStore";

const TOTAL_LEVELS = 20;

const BOSS_LEVELS = [5, 10, 15, 20];

export default function MathWorldPage() {
  const { unlockedLevel, stars } = useWorldStore();

  const { coins } = useCoinStore();

  const { streak } = useStreakStore();

  const totalStars = Object.values(stars ?? {}).reduce(
    (sum, value) => sum + value,
    0,
  );

  const positions = [
    "justify-center",
    "justify-start",
    "justify-center",
    "justify-end",
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto w-full max-w-md px-5 py-6">
        <div>
          <div className="text-5xl">🔢</div>

          <h1 className="mt-4 text-4xl font-black">Maths World</h1>

          <p className="mt-2 text-gray-400">
            Follow the path. Defeat bosses. Master mathematics.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <div className="rounded-3xl border border-white/10 bg-[#111111] p-4 text-center">
            <div className="text-2xl">🔥</div>

            <div className="mt-2 text-lg font-black text-orange-400">
              {streak}
            </div>

            <div className="text-xs text-gray-500">Streak</div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#111111] p-4 text-center">
            <div className="text-2xl">🪙</div>

            <div className="mt-2 text-lg font-black text-[#FF9933]">
              {coins}
            </div>

            <div className="text-xs text-gray-500">Coins</div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#111111] p-4 text-center">
            <div className="text-2xl">⭐</div>

            <div className="mt-2 text-lg font-black text-yellow-400">
              {totalStars}
            </div>

            <div className="text-xs text-gray-500">Stars</div>
          </div>
        </div>

        <div className="mt-5 rounded-3xl border border-[#FF9933]/20 bg-[#111111] p-5">
          <div className="text-xs tracking-wider text-gray-500">
            WORLD PROGRESS
          </div>

          <div className="mt-2 text-3xl font-black text-[#FF9933]">
            Level {Math.min(unlockedLevel, TOTAL_LEVELS)}
          </div>

          <div className="mt-2 text-sm text-gray-400">
            {Math.max(TOTAL_LEVELS - Math.min(unlockedLevel, TOTAL_LEVELS), 0)}{" "}
            levels remaining
          </div>
        </div>

        <div className="relative mt-10 pb-24">
          <div className="absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 rounded-full bg-[#222222]" />

          {Array.from({ length: TOTAL_LEVELS }, (_, index) => index + 1).map(
            (level, index) => {
              const unlocked = level <= unlockedLevel;

              const levelStars = stars?.[level] ?? 0;

              const isBoss = BOSS_LEVELS.includes(level);

              const alignment = positions[index % positions.length];

              if (isBoss) {
                return (
                  <div
                    key={level}
                    className={`relative mb-10 flex ${alignment}`}
                  >
                    {unlocked ? (
                      <Link
                        href={`/play/math/${level}`}
                        className={`relative flex h-28 w-28 flex-col items-center justify-center rounded-full border-4 ${
                          level === 20
                            ? "border-yellow-400 bg-yellow-400/10"
                            : level === 5
                              ? "border-[#FF9933] bg-[#FF9933]/10"
                              : "border-[#38BDF8] bg-[#38BDF8]/10"
                        }`}
                      >
                        <div className="text-3xl">
                          {level === 5 && "🐺"}
                          {level === 10 && "🐉"}
                          {level === 15 && "👑"}
                          {level === 20 && "🦊"}
                        </div>

                        <div className="mt-1 text-xs font-bold">BOSS</div>

                        <div className="text-lg font-black">{level}</div>
                      </Link>
                    ) : (
                      <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-4 border-white/10 bg-[#111111] opacity-50">
                        <div className="text-2xl">🔒</div>

                        <div className="mt-2 text-sm font-bold">Boss</div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <div key={level} className={`relative mb-8 flex ${alignment}`}>
                  {unlocked ? (
                    <Link
                      href={`/play/math/${level}`}
                      className={`group relative flex h-20 w-20 flex-col items-center justify-center rounded-full border-4 transition-all duration-300 ${
                        level === unlockedLevel
                          ? "border-[#38BDF8] bg-[#38BDF8]/20 shadow-[0_0_25px_rgba(56,189,248,0.35)]"
                          : "border-[#FF9933]/40 bg-[#111111]"
                      }`}
                    >
                      {level === unlockedLevel && (
                        <div className="absolute -top-2 rounded-full bg-[#38BDF8] px-2 py-1 text-[10px] font-bold text-black">
                          PLAY
                        </div>
                      )}

                      <div className="text-lg font-black">{level}</div>

                      <div className="mt-1 text-[10px]">
                        {levelStars >= 1 ? "⭐" : "☆"}
                        {levelStars >= 2 ? "⭐" : "☆"}
                        {levelStars >= 3 ? "⭐" : "☆"}
                      </div>
                    </Link>
                  ) : (
                    <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border-4 border-white/10 bg-[#111111] opacity-50">
                      <div className="text-xl">🔒</div>

                      <div className="mt-1 text-xs">{level}</div>
                    </div>
                  )}
                </div>
              );
            },
          )}
        </div>
      </div>
    </main>
  );
}
