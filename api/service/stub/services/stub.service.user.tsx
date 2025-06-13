import { UpdateUserDTO, UserDTO } from "../../dto/dto.user";
import { IUserService } from "../../interface/service.interface.user";
import { users } from "../data/stub.data.users";

export class UserServiceStub implements IUserService {
  async updateUser(user: UpdateUserDTO): Promise<UserDTO> {
    const index = users.findIndex((x) => x.Id === user.Id);
    users[index] = user as UserDTO;
    return users[index];
  }
}
