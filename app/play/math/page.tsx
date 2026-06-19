"use client";

import Link from "next/link";
import { useWorldStore } from "../../../store/worldStore";

export default function MathWorldPage() {
  const { unlockedLevel } = useWorldStore();

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-[430px] flex-col px-6 py-8">
        <div className="mt-8">
          <div className="text-5xl">🔢</div>

          <h1 className="mt-4 text-4xl font-black">Maths World</h1>

          <p className="mt-3 text-gray-400">
            Complete levels and unlock new challenges.
          </p>
        </div>

        <div className="mt-10 space-y-4">
          {[1, 2, 3].map((level) => {
            const unlocked = level <= unlockedLevel;

            if (unlocked) {
              return (
                <Link
                  key={level}
                  href={`/play/math/${level}`}
                  className="block rounded-3xl border border-green-500/20 bg-[#111111] p-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-green-400">OPEN</div>

                      <div className="mt-2 text-2xl font-bold">
                        Level {level}
                      </div>
                    </div>

                    <div className="text-4xl">✅</div>
                  </div>
                </Link>
              );
            }

            return (
              <div
                key={level}
                className="rounded-3xl border border-white/10 bg-[#111111] p-6 opacity-50"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-500">LOCKED</div>

                    <div className="mt-2 text-2xl font-bold">Level {level}</div>
                  </div>

                  <div className="text-4xl">🔒</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
