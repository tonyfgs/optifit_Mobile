export const ESearchExerciceFilter = {
  NAME: "NAME",
  TARGET: "TARGET",
  NONE: "NONE",
} as const;

export type ESearchExerciceFilter = keyof typeof ESearchExerciceFilter;

export const searchExerciceFilters: ESearchExerciceFilter[] = Object.values(
  ESearchExerciceFilter
);
