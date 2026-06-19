import { create } from "zustand";

interface WorldStore {
  unlockedLevel: number;

  unlockLevel: (
    level: number
  ) => void;

  resetWorld: () => void;
}

export const useWorldStore =
  create<WorldStore>((set) => ({
    unlockedLevel: 1,

    unlockLevel: (level) =>
      set((state) => ({
        unlockedLevel:
          Math.max(
            state.unlockedLevel,
            level
          ),
      })),

    resetWorld: () =>
      set({
        unlockedLevel: 1,
      }),
  }));