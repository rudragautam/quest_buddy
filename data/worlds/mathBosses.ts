export type BossType =
  | "mini-boss"
  | "boss"
  | "world-master";

export interface MathBoss {
  level: number;

  id: string;

  name: string;

  type: BossType;

  emoji: string;

  title: string;

  description: string;

  rewardXp: number;

  rewardCoins: number;

  achievementId: string;
}

export const mathBosses: Record<
  number,
  MathBoss
> = {
  5: {
    level: 5,

    id: "number-wolf",

    name: "Number Wolf",

    type: "mini-boss",

    emoji: "🐺",

    title: "Guardian Of Arithmetic",

    description:
      "The first guardian standing between you and the deeper paths of Maths World.",

    rewardXp: 50,

    rewardCoins: 25,

    achievementId: "mini_boss_1",
  },

  10: {
    level: 10,

    id: "logic-dragon",

    name: "Logic Dragon",

    type: "boss",

    emoji: "🐉",

    title: "Keeper Of Patterns",

    description:
      "A legendary dragon who tests logic, speed and accuracy.",

    rewardXp: 100,

    rewardCoins: 50,

    achievementId: "boss_1",
  },

  15: {
    level: 15,

    id: "ancient-calculator",

    name: "Ancient Calculator",

    type: "boss",

    emoji: "👑",

    title: "The Forgotten Machine",

    description:
      "An ancient intelligence capable of solving impossible calculations.",

    rewardXp: 100,

    rewardCoins: 50,

    achievementId: "boss_2",
  },

  20: {
    level: 20,

    id: "grand-sage",

    name: "Grand Sage Of Numbers",

    type: "world-master",

    emoji: "🦊",

    title: "Master Of Maths World",

    description:
      "The final challenge. Defeat the Sage and complete the world.",

    rewardXp: 200,

    rewardCoins: 100,

    achievementId: "math_world_complete",
  },
};

export const getMathBoss = (
  level: number
) => {
  return mathBosses[level];
};

export const isBossLevel = (
  level: number
) => {
  return Boolean(mathBosses[level]);
};