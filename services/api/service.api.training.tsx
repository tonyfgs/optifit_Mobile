import { TrainingDTO } from "../dtos/dto.training";
import { ITrainingService } from "../interfaces/service.interface.training";

export class TrainingServiceApi implements ITrainingService {
  private readonly URL =
    "https://trainingsvc.duckdns.org/api/training/trainingprograms";

  async getTraining(id: string): Promise<TrainingDTO | undefined> {
    const response = await fetch(`${this.URL}/${id}`);
    if (!response.ok) {
      throw new Error(
        `Erreur lors du chargement du training ${id}: ${response.statusText}`
      );
    }
    const data = await response.json();
    return data;
  }

  createTraining(training: TrainingDTO): Promise<TrainingDTO | undefined> {
    throw new Error("Method not implemented.");
  }

  deleteTraining(id: string): Promise<TrainingDTO | undefined> {
    throw new Error("Method not implemented.");
  }
}
