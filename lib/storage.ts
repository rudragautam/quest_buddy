export const STORAGE_KEYS = {
  XP: "questbuddy_xp",
  LEVEL: "questbuddy_level",
};

export const saveXp = (xp: number) => {
  localStorage.setItem(
    STORAGE_KEYS.XP,
    xp.toString()
  );
};

export const getXp = () => {
  const value = localStorage.getItem(
    STORAGE_KEYS.XP
  );

  return value ? parseInt(value, 10) : 0;
};

export const saveLevel = (level: number) => {
  localStorage.setItem(
    STORAGE_KEYS.LEVEL,
    level.toString()
  );
};

export const getLevel = () => {
  const value = localStorage.getItem(
    STORAGE_KEYS.LEVEL
  );

  return value ? parseInt(value, 10) : 1;
};