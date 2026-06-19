"use client";

import Link from "next/link";
import { useGameStore } from "../../store/gameStore";
import { useResultStore } from "../../store/resultStore";

export default function LevelCompletePage() {
  const { xp, level } = useGameStore();

  const { totalQuestions, correctAnswers, wrongAnswers, accuracy, xpEarned } =
    useResultStore();

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-[430px] flex-col items-center justify-center px-6">
        <div className="text-7xl">🦊</div>

        <div className="mt-6 text-center">
          <div className="text-sm uppercase tracking-widest text-[#38BDF8]">
            Wise Fox Report
          </div>

          <h1 className="mt-3 text-4xl font-black">LEVEL COMPLETE</h1>
        </div>

        <div className="mt-10 w-full rounded-3xl border border-white/10 bg-[#111111] p-6">
          <div className="flex justify-between py-2">
            <span className="text-gray-400">Questions</span>

            <span>{totalQuestions}</span>
          </div>

          <div className="flex justify-between py-2">
            <span className="text-gray-400">Correct</span>

            <span className="text-green-400">{correctAnswers}</span>
          </div>

          <div className="flex justify-between py-2">
            <span className="text-gray-400">Wrong</span>

            <span className="text-red-400">{wrongAnswers}</span>
          </div>

          <div className="flex justify-between py-2">
            <span className="text-gray-400">Accuracy</span>

            <span>{accuracy}%</span>
          </div>

          <div className="mt-4 border-t border-white/10 pt-4">
            <div className="text-center">
              <div className="text-sm text-gray-500">XP EARNED</div>

              <div className="mt-2 text-5xl font-black text-[#FF9933]">
                +{xpEarned}
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-white/10 pt-4">
            <div className="flex justify-between">
              <span className="text-gray-400">Current Level</span>

              <span className="font-bold text-[#38BDF8]">L{level}</span>
            </div>

            <div className="mt-2 flex justify-between">
              <span className="text-gray-400">Total XP</span>

              <span className="font-bold text-[#FF9933]">{xp}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 w-full">
          <Link
            href="/quiz"
            className="flex h-14 w-full items-center justify-center rounded-2xl bg-[#FF9933] font-bold text-black"
          >
            Next Level
          </Link>
        </div>
      </div>
    </main>
  );
}
