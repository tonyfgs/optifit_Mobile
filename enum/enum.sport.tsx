export const ESport = {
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

export type ESport = keyof typeof ESport;

export const Sports: ESport[] = Object.values(ESport);
