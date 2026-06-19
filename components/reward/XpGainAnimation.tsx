"use client";

import { AnimatePresence, motion } from "framer-motion";

interface XpGainAnimationProps {
  show: boolean;
  amount: number;
}

export default function XpGainAnimation({
  show,
  amount,
}: XpGainAnimationProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            y: -30,
            scale: 1.1,
          }}
          exit={{
            opacity: 0,
            y: -50,
          }}
          transition={{
            duration: 1,
          }}
          className="pointer-events-none fixed left-1/2 top-1/2 z-50 -translate-x-1/2 text-4xl font-black text-[#FF9933]"
        >
          +{amount} XP
        </motion.div>
      )}
    </AnimatePresence>
  );
}
