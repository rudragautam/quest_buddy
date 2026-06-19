"use client";

import { motion, AnimatePresence } from "framer-motion";

interface LevelUpModalProps {
  open: boolean;
  level: number;
  onClose: () => void;
}

export default function LevelUpModal({
  open,
  level,
  onClose,
}: LevelUpModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{
                scale: 0.8,
                opacity: 0,
                y: 40,
              }}
              animate={{
                scale: 1,
                opacity: 1,
                y: 0,
              }}
              exit={{
                scale: 0.8,
                opacity: 0,
              }}
              transition={{
                type: "spring",
                stiffness: 250,
              }}
              className="w-full max-w-sm rounded-3xl border border-[#FF9933]/30 bg-[#111111] p-6 text-center"
            >
              <div className="text-6xl">🎉</div>

              <div className="mt-4 text-sm uppercase tracking-[0.3em] text-[#38BDF8]">
                Level Up
              </div>

              <h2 className="mt-3 text-4xl font-black">Level {level}</h2>

              <p className="mt-3 text-gray-400">Your wisdom grows stronger.</p>

              <button
                onClick={onClose}
                className="mt-6 h-12 w-full rounded-2xl bg-[#FF9933] font-bold text-black"
              >
                Continue
              </button>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
