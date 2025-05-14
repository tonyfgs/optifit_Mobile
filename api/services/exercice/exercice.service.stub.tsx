import { AbstractService } from "../abstract.service";
import { IExerciceInterface } from "./exercice.service.interface";

export class ExerciceStubService
  extends AbstractService
  implements IExerciceInterface
{
  async getExercices() {
    return [];
  }
}
