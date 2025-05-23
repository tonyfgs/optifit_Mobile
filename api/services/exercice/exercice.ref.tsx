import { UserStubService } from "../user/user.service.stub";
import { ExerciceAPIService } from "./exercice.service.api";

export const ExerciceServiceRef = new ExerciceAPIService();
export const UserServiceRef = new UserStubService();
