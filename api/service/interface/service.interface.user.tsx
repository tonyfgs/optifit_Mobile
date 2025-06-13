import { UpdateUserDTO, UserDTO } from "../dto/dto.user";

export interface IUserService {
  updateUser(user: UpdateUserDTO): Promise<UserDTO>;
}
