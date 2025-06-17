export const EGoal = {
  WEIGHT_LOSS: "WEIGHT_LOSS",
  MASS_GAIN: "MASS_GAIN",
  FITNESS: "FITNESS",
  IMPROVE_STAMINA: "IMPROVE_STAMINA",
  KEEP_FIT: "KEEP_FIT",
  NONE: "NONE",
} as const;

export type EGoal = keyof typeof EGoal;

export const Goals: EGoal[] = Object.values(EGoal);
