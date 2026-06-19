"use client";

import { AnimatePresence, motion } from "framer-motion";

interface ExitLevelModalProps {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function ExitLevelModal({
  open,
  onCancel,
  onConfirm,
}: ExitLevelModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center px-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{
                scale: 0.9,
                y: 30,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                y: 0,
                opacity: 1,
              }}
              exit={{
                scale: 0.9,
                opacity: 0,
              }}
              className="w-full max-w-sm rounded-3xl border border-red-500/20 bg-[#111111] p-6"
            >
              <div className="text-center">
                <div className="text-5xl">⚠️</div>

                <h2 className="mt-4 text-2xl font-black">Leave Level?</h2>

                <p className="mt-3 text-gray-400">
                  Current level progress will be lost.
                </p>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={onCancel}
                  className="h-12 flex-1 rounded-2xl border border-white/10 bg-black"
                >
                  Stay
                </button>

                <button
                  onClick={onConfirm}
                  className="h-12 flex-1 rounded-2xl bg-red-500 font-bold text-white"
                >
                  Leave
                </button>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
