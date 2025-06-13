import { ESearchExerciceFilter } from "@/enum/enum.search-filter.exercice";
import { AbstractServiceApi } from "../../api/common/service.api.abstract";
import { UpdateExerciceDTO } from "../../dto/dto.catalog";
import { DeleteDTO } from "../../dto/dto.generic";
import { ExerciceDTO } from "../../dto/dto.training";
import { ICatalogService } from "../../interface/service.interface.catalog";
import { exercices } from "../data/stub.data.exercices";

export class CatalogServiceStub
  extends AbstractServiceApi
  implements ICatalogService
{
  getAllExercices(): Promise<ExerciceDTO[]> {
    return Promise.resolve(exercices);
  }

  getExercices(spec: ESearchExerciceFilter): Promise<ExerciceDTO[]> {
    return Promise.resolve(exercices);
  }

  getExercice(id: string): Promise<ExerciceDTO | undefined> {
    return Promise.resolve(exercices.find((x) => x.Id === id));
  }

  addExercice(exercice: ExerciceDTO): Promise<ExerciceDTO> {
    exercices.push(exercice);
    return Promise.resolve(exercice);
  }

  editExercice(
    id: string,
    exercice: UpdateExerciceDTO
  ): Promise<UpdateExerciceDTO | undefined> {
    const ex = exercices.find((x) => x.Id === id);
    if (ex != null) {
      Object.entries(exercice).forEach(([key, value]) => {
        if (value !== undefined) {
          // @ts-ignore : typage des clés non dynamique
          ex[key] = value;
        }
      });
    }
    return Promise.resolve(ex);
  }

  deleteExercice(id: string): Promise<DeleteDTO> {
    const dto: DeleteDTO = {
      Id: id,
    };
    return Promise.resolve(dto);
  }
}
