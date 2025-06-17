import { ESearchTrainingFilter } from "@/enums/enum.search-filter.training";
import {
  ExerciceDTO,
  SessionDTO,
  TrainingDTO,
  UpdateTrainingDTO,
} from "../dtos/dto.training";
import { ITrainingService } from "../interfaces/service.interface.training";
import { AbstractServiceApi } from "./commons/service.api.abstract";

export class TrainingServiceApi
  extends AbstractServiceApi
  implements ITrainingService
{
  async getAllTrainings(): Promise<TrainingDTO[]> {
    const response = await fetch(
      "https://trainingsvc.duckdns.org/api/training/trainingprograms"
    );
    if (!response.ok) {
      throw new Error(
        `Erreur lors du chargement des trainings: ${response.statusText}`
      );
    }
    const data = await response.json();
    return data as TrainingDTO[];
  }
  getTrainings(spec: ESearchTrainingFilter): Promise<TrainingDTO[]> {
    throw new Error("Method not implemented.");
  }
  getTraining(id: string): Promise<TrainingDTO | undefined> {
    throw new Error("Method not implemented.");
  }
  getSession(id: string): Promise<SessionDTO | undefined> {
    throw new Error("Method not implemented.");
  }
  getExercice(id: string): Promise<ExerciceDTO | undefined> {
    throw new Error("Method not implemented.");
  }
  createTraining(training: TrainingDTO): Promise<TrainingDTO | undefined> {
    throw new Error("Method not implemented.");
  }
  editTraining(
    training: UpdateTrainingDTO
  ): Promise<UpdateTrainingDTO> | undefined {
    throw new Error("Method not implemented.");
  }
  duplicateTraining(id: string): Promise<TrainingDTO | undefined> {
    throw new Error("Method not implemented.");
  }
  deleteTraining(id: string): Promise<TrainingDTO | undefined> {
    throw new Error("Method not implemented.");
  }
}
