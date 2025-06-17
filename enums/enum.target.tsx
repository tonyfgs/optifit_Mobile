export const ETarget = {
  Chest: "Chest",
  Leg: "Leg",
  Arm: "Arm",
  Cardio: "Cardio",
  Back: "Back",
  None: "None",
} as const;

export type ETarget = keyof typeof ETarget;

export const Target: ETarget[] = Object.values(ETarget);

export function ToString(target: ETarget): string {
  switch (target) {
    case "Chest":
      return "Torse";
    case "Leg":
      return "Jambes";
    case "Arm":
      return "Bras";
    case "Cardio":
      return "Cardio";
    case "Back":
      return "Dos";
    default:
      return "Aucun";
  }
}
