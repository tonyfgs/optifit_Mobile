export const EHealthProblem = {
  ARTHROSE: "ARTHROSE",
  MIGRAINE: "MIGRAINE",
  NONE: "NONE",
} as const;

export type EHealthProblem = keyof typeof EHealthProblem;

export const HealthProblems: EHealthProblem[] = Object.values(EHealthProblem);
