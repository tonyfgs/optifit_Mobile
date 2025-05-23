import { IExerciceService } from "./exercice/exercice.service.interface";
import { ExerciceStubService } from "./exercice/exercice.service.stub";
import { IUserService } from "./user/user.service.interface";
import { UserStubService } from "./user/user.service.stub";

export const ExerciceServiceRef: IExerciceService = new ExerciceStubService();
export const UserServiceRef: IUserService = new UserStubService();
