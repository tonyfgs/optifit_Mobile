import { TrainingDTO } from "../dtos/dto.training";

export interface ITrainingService {
  getTraining(id: string): Promise<TrainingDTO | undefined>;
  createTraining(training: TrainingDTO): Promise<TrainingDTO | undefined>;
  deleteTraining(id: string): Promise<TrainingDTO | undefined>;
}
