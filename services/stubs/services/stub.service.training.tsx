import { TrainingDTO } from "../../dtos/dto.training";
import { ITrainingService } from "../../interfaces/service.interface.training";
import { trainings } from "../data/stub.data.trainings";

export class TrainingServiceStub implements ITrainingService {
  getTraining(id: string): Promise<TrainingDTO | undefined> {
    return Promise.resolve(trainings.find((x) => x.id === id));
  }
  createTraining(training: TrainingDTO): Promise<TrainingDTO | undefined> {
    trainings.push(training);
    return Promise.resolve(training);
  }
  deleteTraining(id: string): Promise<TrainingDTO | undefined> {
    const index = trainings.findIndex((x) => x.id === id);
    if (index !== -1) {
      const [deleted] = trainings.splice(index, 1);
      return Promise.resolve(deleted);
    }
    return Promise.resolve(undefined);
  }
}
