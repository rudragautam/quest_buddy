"use client";

import { useStreakStore } from "@/store/streakStore";

export default function StreakBanner() {
  const { streak } = useStreakStore();

  if (streak <= 0) {
    return (
      <div className="rounded-3xl border border-[#FF9933]/20 bg-[#111111] p-4">
        <div className="flex items-center gap-3">
          <div className="text-3xl">🔥</div>

          <div>
            <div className="font-bold text-white">Start Your Streak</div>

            <div className="text-sm text-gray-400">Complete a level today.</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-[#FF9933]/20 bg-[#111111] p-4">
      <div className="flex items-center gap-3">
        <div className="text-3xl">🔥</div>

        <div>
          <div className="font-bold text-[#FF9933]">{streak} Day Streak</div>

          <div className="text-sm text-gray-400">Keep learning daily.</div>
        </div>
      </div>
    </div>
  );
}
