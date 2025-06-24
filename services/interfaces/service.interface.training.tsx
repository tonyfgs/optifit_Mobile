import { TrainingDTO } from "../dtos/dto.training";
import { UserDTO } from "../dtos/dto.user";

export interface ITrainingService {
  getTraining(id: string): Promise<TrainingDTO | undefined>;
  generateTraining(user: UserDTO): Promise<TrainingDTO | undefined>;
}
