import apiClient from "@/api/client";
import { AUTH } from "@/api/endpoints";
import { User } from "@/model/User";
import { AbstractService as AbstractAPIService } from "../abstract.service";
import { IUserService } from "./user.service.interface";

export class UserAPIService extends AbstractAPIService implements IUserService {
  async login(email: string, password: string): Promise<User> {
    return this.request(async () => {
      const response = await apiClient.get(AUTH.LOGIN);
      return response.data.data;
    });
  }
}
