export const ETarget = {
  CHEST: "CHEST",
  LEGS: "LEGS",
  ARMS: "ARMS",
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
    case "LEGS":
      return "Jambes";
    case "ARMS":
      return "Bras";
    case "CARDIO":
      return "Cardio";
    case "BACK":
      return "Dos";
    default:
      return "Aucun";
  }
}
