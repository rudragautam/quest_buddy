import { create } from "zustand";

const STORAGE_KEY = "questbuddy_math_world";

interface WorldStore {
  unlockedLevel: number;

  stars: Record<number, number>;

  unlockLevel: (level: number) => void;

  setStars: (
    level: number,
    starsEarned: number
  ) => void;

  resetWorld: () => void;
}

const getInitialState = () => {
  if (typeof window === "undefined") {
    return {
      unlockedLevel: 1,
      stars: {},
    };
  }

  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    return {
      unlockedLevel: 1,
      stars: {},
    };
  }

  try {
    return JSON.parse(saved);
  } catch {
    return {
      unlockedLevel: 1,
      stars: {},
    };
  }
};

export const useWorldStore = create<WorldStore>((set, get) => ({
  ...getInitialState(),

  unlockLevel: (level) => {
    const nextState = {
      ...get(),
      unlockedLevel: Math.max(
        get().unlockedLevel,
        level
      ),
    };

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        unlockedLevel: nextState.unlockedLevel,
        stars: nextState.stars,
      })
    );

    set({
      unlockedLevel: nextState.unlockedLevel,
    });
  },

  setStars: (level, starsEarned) => {
    const currentStars =
      get().stars[level] ?? 0;

    const updatedStars = {
      ...get().stars,
      [level]: Math.max(
        currentStars,
        starsEarned
      ),
    };

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        unlockedLevel: get().unlockedLevel,
        stars: updatedStars,
      })
    );

    set({
      stars: updatedStars,
    });
  },

  resetWorld: () => {
    localStorage.removeItem(STORAGE_KEY);

    set({
      unlockedLevel: 1,
      stars: {},
    });
  },
}));