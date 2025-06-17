import { ETarget } from "@/enums/enum.target";

export interface ExerciceTemplateDTO {
  id: string;
  name: string;
  description: string;
  target: ETarget;
  image: string;
  video: string;
}

export interface UpdateExerciceDTO {
  id: string;
  name?: string;
  description?: string;
  target?: ETarget;
  image?: string;
  video?: string;
}
