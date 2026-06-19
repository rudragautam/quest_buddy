"use client";

import Link from "next/link";

export default function PlayPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-[430px] flex-col px-6 py-8">
        <div className="mt-10 text-center">
          <div className="text-6xl">🦊</div>

          <h1 className="mt-4 text-4xl font-black">Choose Your World</h1>

          <p className="mt-3 text-gray-400">
            Every world contains quests, XP and rewards.
          </p>
        </div>

        <div className="mt-12 space-y-4">
          <Link
            href="/play/math"
            className="block rounded-3xl border border-[#FF9933]/20 bg-[#111111] p-6 transition hover:border-[#FF9933]"
          >
            <div className="text-3xl">🔢</div>

            <div className="mt-3 text-2xl font-bold">Maths World</div>

            <div className="mt-2 text-gray-400">
              Practice arithmetic, logic and problem solving.
            </div>

            <div className="mt-4 inline-flex rounded-full bg-green-500/10 px-3 py-1 text-sm text-green-400">
              Open
            </div>
          </Link>

          <div className="rounded-3xl border border-white/10 bg-[#111111] p-6 opacity-50">
            <div className="text-3xl">🧠</div>

            <div className="mt-3 text-2xl font-bold">Reasoning World</div>

            <div className="mt-2 text-gray-400">Coming Soon</div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#111111] p-6 opacity-50">
            <div className="text-3xl">🌍</div>

            <div className="mt-3 text-2xl font-bold">GK World</div>

            <div className="mt-2 text-gray-400">Coming Soon</div>
          </div>
        </div>
      </div>
    </main>
  );
}
