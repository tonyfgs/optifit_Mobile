import { ICatalogService } from "./interface/service.interface.catalog";
import { ITrainingService } from "./interface/service.interface.training";
import { IUserService } from "./interface/service.interface.user";
import { CatalogServiceStub } from "./stub/service.stub.catalog";
import { TrainingServiceStub } from "./stub/service.stub.training";
import { UserServiceStub } from "./stub/service.stub.user";

export const CatalogServiceRef: ICatalogService = new CatalogServiceStub();
export const UserServiceRef: IUserService = new UserServiceStub();
export const TrainingServiceRef: ITrainingService = new TrainingServiceStub();
