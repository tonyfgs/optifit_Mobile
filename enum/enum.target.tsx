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

export function ToString(target: ETarget): string {
  switch (target) {
    case "CHEST":
      return "Torse";
    case "LEG":
      return "Jambes";
    case "ARM":
      return "Bras";
    case "CARDIO":
      return "Cardio";
    case "BACK":
      return "Dos";
    default:
      return "Aucun";
  }
}
