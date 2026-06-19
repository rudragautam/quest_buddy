import { create } from "zustand";

const STORAGE_KEY = "questbuddy_streak";

const DAILY_REWARD_KEY =
  "questbuddy_daily_reward";

interface StreakStore {
  streak: number;

  lastPlayedDate: string | null;

  lastRewardClaim: string | null;

  initializeStreak: () => void;

  completeDailyQuest: () => void;

  claimDailyReward: () => boolean;

  resetStreak: () => void;
}

interface StreakState {
  streak: number;

  lastPlayedDate: string | null;

  lastRewardClaim: string | null;
}

const today = () =>
  new Date().toISOString().split("T")[0];

const yesterday = () => {
  const date = new Date();

  date.setDate(date.getDate() - 1);

  return date.toISOString().split("T")[0];
};

const loadState = (): StreakState => {
  if (typeof window === "undefined") {
    return {
      streak: 0,
      lastPlayedDate: null,
      lastRewardClaim: null,
    };
  }

  try {
    const saved = localStorage.getItem(
      STORAGE_KEY
    );

    const reward =
      localStorage.getItem(
        DAILY_REWARD_KEY
      );

    if (!saved) {
      return {
        streak: 0,
        lastPlayedDate: null,
        lastRewardClaim: reward,
      };
    }

    return {
      ...JSON.parse(saved),
      lastRewardClaim: reward,
    };
  } catch {
    return {
      streak: 0,
      lastPlayedDate: null,
      lastRewardClaim: null,
    };
  }
};

const saveState = (
  streak: number,
  lastPlayedDate: string | null
) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      streak,
      lastPlayedDate,
    })
  );
};

export const useStreakStore =
  create<StreakStore>((set, get) => ({
    ...loadState(),

    initializeStreak: () => {
      const state = loadState();

      const todayDate = today();

      if (!state.lastPlayedDate) {
        set(state);

        return;
      }

      const isToday =
        state.lastPlayedDate === todayDate;

      const isYesterday =
        state.lastPlayedDate === yesterday();

      if (isToday || isYesterday) {
        set(state);

        return;
      }

      saveState(0, null);

      set({
        streak: 0,
        lastPlayedDate: null,
        lastRewardClaim:
          state.lastRewardClaim,
      });
    },

    completeDailyQuest: () => {
      const current = get();

      const todayDate = today();

      if (
        current.lastPlayedDate ===
        todayDate
      ) {
        return;
      }

      const nextStreak =
        current.lastPlayedDate ===
        yesterday()
          ? current.streak + 1
          : 1;

      saveState(nextStreak, todayDate);

      set({
        streak: nextStreak,
        lastPlayedDate: todayDate,
      });
    },

    claimDailyReward: () => {
      const todayDate = today();

      if (
        get().lastRewardClaim ===
        todayDate
      ) {
        return false;
      }

      localStorage.setItem(
        DAILY_REWARD_KEY,
        todayDate
      );

      set({
        lastRewardClaim: todayDate,
      });

      return true;
    },

    resetStreak: () => {
      localStorage.removeItem(
        STORAGE_KEY
      );

      localStorage.removeItem(
        DAILY_REWARD_KEY
      );

      set({
        streak: 0,
        lastPlayedDate: null,
        lastRewardClaim: null,
      });
    },
  }));