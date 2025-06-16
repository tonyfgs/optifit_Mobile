import { ICatalogService } from "./interface/service.interface.catalog";
import { IIdentityService } from "./interface/service.interface.identity";
import { ITrainingService } from "./interface/service.interface.training";
import { IUserService } from "./interface/service.interface.user";
import { CatalogServiceStub } from "./stub/services/stub.service.catalog";
import { IdentityServiceStub } from "./stub/services/stub.service.identity";
import { TrainingServiceStub } from "./stub/services/stub.service.training";
import { UserServiceStub } from "./stub/services/stub.service.user";

export const CatalogServiceRef: ICatalogService = new CatalogServiceStub();
export const UserServiceRef: IUserService = new UserServiceStub();
export const IdentityServiceRef: IIdentityService = new IdentityServiceStub();
export const TrainingServiceRef: ITrainingService = new TrainingServiceStub();
