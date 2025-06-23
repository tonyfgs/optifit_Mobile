export const ESearchTrainingFilter = {
  NAME: "NAME",
  DATE: "DATE",
  DESCRIPTION: "DESCRIPTION",
  NONE: "NONE",
} as const;

export type ESearchTrainingFilter = keyof typeof ESearchTrainingFilter;

export const SearchTrainingFilters: ESearchTrainingFilter[] = Object.values(
  ESearchTrainingFilter
);
