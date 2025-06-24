import { TrainingDTO } from "../dtos/dto.training";
import { UserDTO } from "../dtos/dto.user";
import { ITrainingService } from "../interfaces/service.interface.training";

export class TrainingServiceApi implements ITrainingService {
  private readonly URL = "https://trainingsvc.duckdns.org/api";

  async getTraining(id: string): Promise<TrainingDTO | undefined> {
    const response = await fetch(`${this.URL}/training/trainingprograms/${id}`);

    if (!response.ok) {
      throw new Error(
        `Erreur lors du chargement du programme ${id}: ${response.statusText}`
      );
    }

    return await response.json();
  }

  async generateTraining(user: UserDTO): Promise<TrainingDTO | undefined> {
    const response = await fetch(
      `${this.URL}/ai/TrainingProgramGeneration/generate`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      }
    );

    // if (response.status !== 200) {
    //   throw new Error(
    //     `Erreur lors de la génération du programme: ${response.statusText}`
    //   );
    // }

    return await response.json();
  }
}
