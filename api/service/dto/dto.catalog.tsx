import { ETarget } from "@/enum/enum.target";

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
