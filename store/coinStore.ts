import { create } from "zustand";

const STORAGE_KEY = "questbuddy_coins";

interface CoinStore {
  coins: number;

  addCoins: (amount: number) => void;

  spendCoins: (amount: number) => boolean;

  resetCoins: () => void;
}

const loadCoins = () => {
  if (typeof window === "undefined") {
    return 0;
  }

  const saved = localStorage.getItem(STORAGE_KEY);

  return saved ? Number(saved) : 0;
};

const saveCoins = (coins: number) => {
  localStorage.setItem(
    STORAGE_KEY,
    coins.toString()
  );
};

export const useCoinStore = create<CoinStore>(
  (set, get) => ({
    coins: loadCoins(),

    addCoins: (amount) => {
      const nextCoins =
        get().coins + amount;

      saveCoins(nextCoins);

      set({
        coins: nextCoins,
      });
    },

    spendCoins: (amount) => {
      const currentCoins =
        get().coins;

      if (currentCoins < amount) {
        return false;
      }

      const nextCoins =
        currentCoins - amount;

      saveCoins(nextCoins);

      set({
        coins: nextCoins,
      });

      return true;
    },

    resetCoins: () => {
      localStorage.removeItem(
        STORAGE_KEY
      );

      set({
        coins: 0,
      });
    },
  })
);