import { ICatalogService } from "./interfaces/service.interface.catalog";
import { IIdentityService } from "./interfaces/service.interface.identity";
import { ITrainingService } from "./interfaces/service.interface.training";
import { IUserService } from "./interfaces/service.interface.user";
import { CatalogServiceStub } from "./stubs/services/stub.service.catalog";
import { IdentityServiceStub } from "./stubs/services/stub.service.identity";
import { TrainingServiceStub } from "./stubs/services/stub.service.training";
import { UserServiceStub } from "./stubs/services/stub.service.user";

export const CatalogServiceRef: ICatalogService = new CatalogServiceStub();
export const UserServiceRef: IUserService = new UserServiceStub();
export const IdentityServiceRef: IIdentityService = new IdentityServiceStub();
export const TrainingServiceRef: ITrainingService = new TrainingServiceStub();
