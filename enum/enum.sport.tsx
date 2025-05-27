export const Esport = {
  FOOTBALL: "FOOTBALL",
  BASKETBALL: "BASKETBALL",
  HANDBALL: "HANDBALL",
  TENNIS: "TENNIS",
  WALKING: "WALKING",
  RUNNING: "RUNNING",
  SKATEBOARD: "SKATEBOARD",
  BIKING: "BIKING",
  YOGA: "YOGA",
  ELSE: "ELSE",
  NONE: "NONE",
} as const;

export type ESport = keyof typeof Esport;

export const Sports: ESport[] = Object.values(Esport);
