export const EHealthProblem = {
  ARTHROSIS: "ARTHROSIS",
  MIGRAINE: "MIGRAINE",
  BACK_PAIN: "BACK_PAIN",
  ASTHMA: "ASTHMA",
  DIABETES: "DIABETES",
  NONE: "NONE",
} as const;

export type EHealthProblem = keyof typeof EHealthProblem;

export const HealthProblems: EHealthProblem[] = Object.values(EHealthProblem);
