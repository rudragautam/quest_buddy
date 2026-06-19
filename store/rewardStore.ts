import { create } from "zustand";

interface RewardStore {
  coins: number;
  levelUp: boolean;

  addCoins: (coins: number) => void;

  setLevelUp: (value: boolean) => void;

  resetReward: () => void;
}

export const useRewardStore =
  create<RewardStore>((set) => ({
    coins: 0,
    levelUp: false,

    addCoins: (coins) =>
      set((state) => ({
        coins: state.coins + coins,
      })),

    setLevelUp: (value) =>
      set({
        levelUp: value,
      }),

    resetReward: () =>
      set({
        levelUp: false,
      }),
  }));