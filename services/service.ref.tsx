import { IdentityServiceApi } from "./api/service.api.identity";
import { TrainingServiceApi } from "./api/service.api.training";
import { UserServiceApi } from "./api/service.api.user";
import { IIdentityService } from "./interfaces/service.interface.identity";
import { ITrainingService } from "./interfaces/service.interface.training";
import { IUserService } from "./interfaces/service.interface.user";

export const UserServiceRef: IUserService = new UserServiceApi();
export const IdentityServiceRef: IIdentityService = new IdentityServiceApi();
export const TrainingServiceRef: ITrainingService = new TrainingServiceApi();
