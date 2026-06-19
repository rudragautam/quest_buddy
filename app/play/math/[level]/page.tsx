"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { mathLevels } from "../../../../data/levels/math";

export default function LevelPage() {
  const params = useParams();

  const level = Number(params.level);

  const questions = mathLevels[level as keyof typeof mathLevels];

  if (!questions) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        Invalid Level
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-[430px] flex-col px-6 py-8">
        <div className="mt-10">
          <div className="text-5xl">🦊</div>

          <h1 className="mt-4 text-4xl font-black">Level {level}</h1>

          <p className="mt-3 text-gray-400">{questions.length} Questions</p>
        </div>

        <div className="mt-8 rounded-3xl border border-white/10 bg-[#111111] p-6">
          <div className="text-[#38BDF8]">Ready to begin?</div>

          <div className="mt-2 text-2xl font-bold">Wise Fox Challenge</div>
        </div>

        <div className="mt-auto">
          <Link
            href="/quiz"
            className="flex h-14 w-full items-center justify-center rounded-2xl bg-[#FF9933] font-bold text-black"
          >
            Start Level
          </Link>
        </div>
      </div>
    </main>
  );
}
