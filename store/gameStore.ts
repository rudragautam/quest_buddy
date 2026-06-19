import { create } from "zustand";

interface GameStore {
  xp: number;
  level: number;

  setXp: (xp: number) => void;

  addXp: (xp: number) => void;

  resetGame: () => void;
}

const calculateLevel = (xp: number) => {
  if (xp >= 1000) return 5;
  if (xp >= 500) return 4;
  if (xp >= 250) return 3;
  if (xp >= 100) return 2;

  return 1;
};

export const useGameStore = create<GameStore>(
  (set) => ({
    xp: 0,
    level: 1,

    setXp: (xp) =>
      set(() => ({
        xp,
        level: calculateLevel(xp),
      })),

    addXp: (earnedXp) =>
      set((state) => {
        const totalXp =
          state.xp + earnedXp;

        return {
          xp: totalXp,
          level: calculateLevel(totalXp),
        };
      }),

    resetGame: () =>
      set({
        xp: 0,
        level: 1,
      }),
  })
);