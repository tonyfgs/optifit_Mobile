import { ETarget } from "@/enum/enum.target";

export type ExerciceTemplateDTO = {
  Id: string;
  Name: string;
  Description: string;
  Target: ETarget;
  Image: string;
  Video: string;
};

export type UpdateExerciceDTO = {
  Id: string;
  Name?: string;
  Description?: string;
  Target?: ETarget;
  Image?: string;
  Video?: string;
};
