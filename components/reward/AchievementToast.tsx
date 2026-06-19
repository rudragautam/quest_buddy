"use client";

import { AnimatePresence, motion } from "framer-motion";

interface AchievementToastProps {
  show: boolean;
  title: string;
}

export default function AchievementToast({
  show,
  title,
}: AchievementToastProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{
            opacity: 0,
            y: -50,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: -50,
          }}
          className="fixed top-6 left-1/2 z-50 -translate-x-1/2 rounded-2xl border border-[#FF9933]/30 bg-[#111111] px-5 py-4"
        >
          🏆 {title}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
