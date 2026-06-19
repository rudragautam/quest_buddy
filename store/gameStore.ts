import { create } from "zustand";

interface GameStore {
  xp: number;
  level: number;

  levelUp: boolean;

  lastLevelReached: number;

  setXp: (xp: number) => void;

  addXp: (xp: number) => void;

  closeLevelUpModal: () => void;

  resetGame: () => void;
}

const calculateLevel = (xp: number) => {
  if (xp >= 1000) return 10;
  if (xp >= 700) return 9;
  if (xp >= 500) return 8;
  if (xp >= 350) return 7;
  if (xp >= 220) return 6;
  if (xp >= 150) return 5;
  if (xp >= 100) return 4;
  if (xp >= 60) return 3;
  if (xp >= 30) return 2;

  return 1;
};

export const useGameStore = create<GameStore>((set) => ({
  xp: 0,

  level: 1,

  levelUp: false,

  lastLevelReached: 1,

  setXp: (xp) =>
    set(() => {
      const calculatedLevel = calculateLevel(xp);

      return {
        xp,
        level: calculatedLevel,
        lastLevelReached: calculatedLevel,
      };
    }),

  addXp: (earnedXp) =>
    set((state) => {
      const totalXp = state.xp + earnedXp;

      const previousLevel = state.level;

      const newLevel = calculateLevel(totalXp);

      const didLevelUp = newLevel > previousLevel;

      return {
        xp: totalXp,

        level: newLevel,

        levelUp: didLevelUp,

        lastLevelReached: didLevelUp
          ? newLevel
          : state.lastLevelReached,
      };
    }),

  closeLevelUpModal: () =>
    set({
      levelUp: false,
    }),

  resetGame: () =>
    set({
      xp: 0,
      level: 1,
      levelUp: false,
      lastLevelReached: 1,
    }),
}));