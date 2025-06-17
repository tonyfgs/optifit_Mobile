import { ESearchExerciceFilter } from "@/enums/enum.search-filter.exercice";
import { UpdateExerciceDTO } from "../dtos/dto.catalog";
import { DeleteDTO } from "../dtos/dto.generic";
import { ExerciceDTO } from "../dtos/dto.training";
import { ICatalogService } from "../interfaces/service.interface.catalog";
import { AbstractServiceApi } from "./commons/service.api.abstract";
import { ENDPOINTS } from "./commons/service.api.constant";

export class CatalogServiceApi
  extends AbstractServiceApi
  implements ICatalogService
{
  async getAllExercices(): Promise<ExerciceDTO[]> {
    const data = await this.request(ENDPOINTS.CATALOG);
    return data as ExerciceDTO[];
  }

  async getExercices(spec: ESearchExerciceFilter): Promise<ExerciceDTO[]> {
    const param = new URLSearchParams({ spec: spec });
    const data = await this.request(`${ENDPOINTS.CATALOG}?${param}`);
    return data as ExerciceDTO[];
  }

  async getExercice(id: string): Promise<ExerciceDTO | undefined> {
    const param = new URLSearchParams({ id });
    const data = await this.request(`${ENDPOINTS.CATALOG}?${param}`);
    return data as ExerciceDTO;
  }

  async addExercice(exercice: ExerciceDTO): Promise<ExerciceDTO> {
    const data = await this.request(ENDPOINTS.CATALOG, {
      method: "POST",
      body: exercice,
    });
    return data as ExerciceDTO;
  }

  async editExercice(
    id: string,
    exercice: UpdateExerciceDTO
  ): Promise<UpdateExerciceDTO | undefined> {
    const param = new URLSearchParams({ id: id });
    const data = await this.request(`${ENDPOINTS.CATALOG}?${param}`, {
      method: "PUT",
      body: exercice,
    });
    return data as UpdateExerciceDTO;
  }

  async deleteExercice(id: string): Promise<DeleteDTO> {
    const param = new URLSearchParams({ id: id });
    const data = await this.request(`${ENDPOINTS.CATALOG}?${param}`, {
      method: "DELETE",
    });
    return data as DeleteDTO;
  }
}
