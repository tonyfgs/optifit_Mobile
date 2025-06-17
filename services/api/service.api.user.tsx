import { UpdateUserDTO, UserDTO } from "../dtos/dto.user";
import { IUserService } from "../interfaces/service.interface.user";
import { AbstractServiceApi } from "./commons/service.api.abstract";
import { ENDPOINTS } from "./commons/service.api.constant";

export class UserServiceApi extends AbstractServiceApi implements IUserService {
  async updateUser(user: UpdateUserDTO): Promise<UserDTO> {
    const data = await this.request(`${ENDPOINTS.USER}`, {
      method: "PUT",
      body: user,
    });
    return data;
  }
}
