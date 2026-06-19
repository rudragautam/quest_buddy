"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { useGameStore } from "@/store/gameStore";
import { useResultStore } from "@/store/resultStore";
import { useWorldStore } from "@/store/worldStore";
import { useCoinStore } from "@/store/coinStore";

export default function LevelCompletePage() {
  const { xp, level } = useGameStore();

  const { coins } = useCoinStore();

  const { unlockedLevel } = useWorldStore();

  const { totalQuestions, correctAnswers, wrongAnswers, accuracy, xpEarned } =
    useResultStore();

  const stars =
    accuracy >= 100 ? 3 : accuracy >= 80 ? 2 : accuracy >= 60 ? 1 : 0;

  const isBossVictory =
    unlockedLevel === 6 ||
    unlockedLevel === 11 ||
    unlockedLevel === 16 ||
    unlockedLevel === 21;

  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-[430px] flex-col px-5 py-6">
        <div className="flex flex-1 flex-col items-center justify-center">
          <motion.div
            initial={{
              scale: 0,
              rotate: -20,
            }}
            animate={{
              scale: 1,
              rotate: 0,
            }}
            transition={{
              type: "spring",
              stiffness: 220,
            }}
            className="text-7xl"
          >
            🦊
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.15,
            }}
            className="mt-5 text-center"
          >
            <div className="text-sm uppercase tracking-[0.35em] text-[#38BDF8]">
              Quest Complete
            </div>

            <h1 className="mt-3 text-5xl font-black">Victory!</h1>
          </motion.div>

          {isBossVictory && (
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.8,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                delay: 0.25,
              }}
              className="mt-4 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-2 text-sm font-bold text-yellow-400"
            >
              👑 Boss Defeated
            </motion.div>
          )}

          <div className="mt-8 flex gap-2 text-5xl">
            {[1, 2, 3].map((star) => (
              <motion.div
                key={star}
                initial={{
                  scale: 0,
                  rotate: -30,
                }}
                animate={{
                  scale: 1,
                  rotate: 0,
                }}
                transition={{
                  delay: 0.35 + star * 0.15,
                  type: "spring",
                }}
              >
                {star <= stars ? "⭐" : "☆"}
              </motion.div>
            ))}
          </div>

          <div className="mt-8 grid w-full grid-cols-2 gap-3">
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.8,
              }}
              className="rounded-3xl border border-[#FF9933]/20 bg-[#111111] p-5 text-center"
            >
              <div className="text-xs tracking-[0.25em] text-gray-500">XP</div>

              <div className="mt-2 text-4xl font-black text-[#FF9933]">
                +{xpEarned}
              </div>
            </motion.div>

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.9,
              }}
              className="rounded-3xl border border-yellow-500/20 bg-[#111111] p-5 text-center"
            >
              <div className="text-xs tracking-[0.25em] text-gray-500">
                COINS
              </div>

              <div className="mt-2 text-4xl font-black text-yellow-400">
                {coins}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 1,
            }}
            className="mt-5 w-full rounded-3xl border border-white/10 bg-[#111111] p-5"
          >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-gray-500">Correct</div>

                <div className="mt-1 text-2xl font-black text-green-400">
                  {correctAnswers}
                </div>
              </div>

              <div>
                <div className="text-xs text-gray-500">Wrong</div>

                <div className="mt-1 text-2xl font-black text-red-400">
                  {wrongAnswers}
                </div>
              </div>

              <div>
                <div className="text-xs text-gray-500">Accuracy</div>

                <div className="mt-1 text-2xl font-black">{accuracy}%</div>
              </div>

              <div>
                <div className="text-xs text-gray-500">Questions</div>

                <div className="mt-1 text-2xl font-black">{totalQuestions}</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 1.15,
            }}
            className="mt-5 w-full rounded-3xl border border-[#38BDF8]/20 bg-[#111111] p-5"
          >
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Player Level</span>

              <span className="font-black text-[#38BDF8]">L{level}</span>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-gray-400">Total XP</span>

              <span className="font-black text-[#FF9933]">{xp}</span>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-gray-400">Highest Unlocked</span>

              <span className="font-black text-green-400">
                {Math.min(unlockedLevel, 20)}
              </span>
            </div>
          </motion.div>
        </div>

        <div className="space-y-3 pb-4">
          <Link
            href={`/play/math/${Math.min(unlockedLevel, 20)}`}
            className="flex h-14 w-full items-center justify-center rounded-2xl bg-[#FF9933] font-bold text-black"
          >
            Next Quest →
          </Link>

          <Link
            href="/play"
            className="flex h-14 w-full items-center justify-center rounded-2xl border border-white/10 bg-[#111111] font-bold"
          >
            Back To Lobby
          </Link>
        </div>
      </div>
    </main>
  );
}
