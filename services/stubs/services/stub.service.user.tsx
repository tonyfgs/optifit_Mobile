import { UpdateUserDTO, UserDTO } from "../../dtos/dto.user";
import { IUserService } from "../../interfaces/service.interface.user";
import { users } from "../data/stub.data.users";

export class UserServiceStub implements IUserService {
  getByEmail(email: string): Promise<UserDTO> {
    const index = users.findIndex((x) => x.email === email);
    return Promise.resolve(users[index]);
  }
  async updateUser(user: UpdateUserDTO): Promise<UserDTO> {
    const index = users.findIndex((x) => x.email === user.email);
    users[index] = user as UserDTO;
    return users[index];
  }
}
