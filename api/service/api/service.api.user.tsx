import { UpdateUserDTO, UserDTO } from "../dto/dto.user";
import { IUserService } from "../interface/service.interface.user";
import { AbstractServiceApi } from "./common/service.api.abstract";
import { ENDPOINTS } from "./common/service.api.constant";

export class UserServiceApi extends AbstractServiceApi implements IUserService {
  async updateUser(user: UpdateUserDTO): Promise<UserDTO> {
    const data = await this.request(`${ENDPOINTS.USER}`, {
      method: "PUT",
      body: user,
    });
    return data;
  }
}
