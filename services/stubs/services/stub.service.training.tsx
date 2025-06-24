import { UserDTO } from "@/services/dtos/dto.user";
import { TrainingDTO } from "../../dtos/dto.training";
import { ITrainingService } from "../../interfaces/service.interface.training";
import { trainings } from "../data/stub.data.trainings";

export class TrainingServiceStub implements ITrainingService {
  getTraining(id: string): Promise<TrainingDTO | undefined> {
    return Promise.resolve(trainings.find((x) => x.id === id));
  }

  generateTraining(user: UserDTO): Promise<TrainingDTO | undefined> {
    return Promise.resolve(trainings[0]);
  }
}
