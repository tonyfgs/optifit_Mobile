export const ECategory = {
  WARM_UP: "WARM_UP",
  TRAINING: "TRAINING",
  STRETCHING: "STRETCHING",
  NONE: "NONE",
} as const;

export type ECategory = keyof typeof ECategory;

export const Categories: ECategory[] = Object.values(ECategory);
