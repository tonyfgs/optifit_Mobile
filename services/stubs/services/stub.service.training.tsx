import { ESearchTrainingFilter } from "@/enums/enum.search-filter.training";
import {
  ExerciceDTO,
  SessionDTO,
  TrainingDTO,
  UpdateTrainingDTO,
} from "../../dtos/dto.training";
import { ITrainingService } from "../../interfaces/service.interface.training";
import { trainings } from "../data/stub.data.trainings";

export class TrainingServiceStub implements ITrainingService {
  getAllTrainings(): Promise<TrainingDTO[]> {
    return Promise.resolve(trainings);
  }
  getTrainings(spec: ESearchTrainingFilter): Promise<TrainingDTO[]> {
    return Promise.resolve(trainings);
  }
  getTraining(id: string): Promise<TrainingDTO | undefined> {
    return Promise.resolve(trainings.find((x) => x.id === id));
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
