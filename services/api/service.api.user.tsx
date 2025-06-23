import { UpdateUserDTO, UserDTO } from "../dtos/dto.user";
import { IUserService } from "../interfaces/service.interface.user";
import { AbstractServiceApi } from "./commons/service.api.abstract";

export class UserServiceApi extends AbstractServiceApi implements IUserService {
  private readonly URL = "https://catalogsvc.duckdns.org/api/exercices";

  async updateUser(user: UpdateUserDTO): Promise<UserDTO> {
    const data = await this.request(`${URL}`, {
      method: "PUT",
      body: user,
    });
    return data;
  }
}
