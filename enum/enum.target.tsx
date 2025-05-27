export const ETarget = {
  CHEST: "CHEST",
  LEG: "LEG",
  ARM: "ARM",
  CARDIO: "CARDIO",
  BACK: "BACK",
  NONE: "NONE",
} as const;

export type ETarget = keyof typeof ETarget;

export const Target: ETarget[] = Object.values(ETarget);
