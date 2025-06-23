import { ESearchExerciceFilter } from "@/enums/enum.search-filter.exercice";
import { UpdateExerciceDTO } from "../dtos/dto.catalog";
import { DeleteDTO } from "../dtos/dto.generic";
import { ExerciceDTO } from "../dtos/dto.training";

export interface ICatalogService {
  getAllExercices(): Promise<ExerciceDTO[]>;
  getExercices(spec: ESearchExerciceFilter): Promise<ExerciceDTO[]>;
  getExercice(id: string): Promise<ExerciceDTO | undefined>;
  addExercice(exercice: ExerciceDTO): Promise<ExerciceDTO>;
  editExercice(
    id: string,
    exercice: UpdateExerciceDTO
  ): Promise<UpdateExerciceDTO | undefined>;
  deleteExercice(id: string): Promise<DeleteDTO>;
}
