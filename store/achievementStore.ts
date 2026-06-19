import { create } from "zustand";

interface Achievement {
  id: string;
  title: string;
  unlocked: boolean;
}

interface AchievementStore {
  achievements: Achievement[];

  unlockAchievement: (
    id: string
  ) => void;
}

export const useAchievementStore =
  create<AchievementStore>((set) => ({
    achievements: [
      {
        id: "first_level",
        title: "First Victory",
        unlocked: false,
      },
      {
        id: "level_5",
        title: "Explorer",
        unlocked: false,
      },
      {
        id: "streak_7",
        title: "Dedicated Learner",
        unlocked: false,
      },
    ],

    unlockAchievement: (id) =>
      set((state) => ({
        achievements:
          state.achievements.map((a) =>
            a.id === id
              ? {
                  ...a,
                  unlocked: true,
                }
              : a
          ),
      })),
  }));