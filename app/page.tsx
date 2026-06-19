"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [username, setUsername] = useState("quest_0000");

  useEffect(() => {
    const random = Math.floor(1000 + Math.random() * 9000);

    setUsername(`quest_${random}`);
  }, []);

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto min-h-screen w-full max-w-[430px] px-6 py-8">
        <div className="pt-10">
          <div className="mb-4 inline-flex rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-400">
            QUESTBUDDY BETA
          </div>

          <h1 className="text-5xl font-black">
            <span className="text-white">Quest</span>

            <span className="text-[#FF9933]">Buddy</span>
          </h1>

          <p className="mt-4 text-gray-400">Meet your guide.</p>
        </div>

        <div className="mt-12 flex justify-center">
          <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#FF9933]/20 bg-[#111111] text-6xl">
            🦊
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#111111] p-4">
          <div className="text-xs uppercase text-gray-500">Username</div>

          <div className="mt-2 text-lg font-bold text-[#38BDF8]">
            {username}
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#111111] p-5">
          <div className="font-bold">Wise Fox says:</div>

          <div className="mt-2 text-gray-400">Every question is a quest.</div>
        </div>

        <div className="mt-10">
          <Link href="/play">
            <button className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#FF9933] font-bold text-black">
              Start Journey
              <ArrowRight size={18} />
            </button>
          </Link>
        </div>
      </div>
    </main>
  );
}
