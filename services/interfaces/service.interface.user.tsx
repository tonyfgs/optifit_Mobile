import { UpdateUserDTO, UserDTO } from "../dtos/dto.user";

export interface IUserService {
  updateUser(user: UpdateUserDTO): Promise<UserDTO>;
}
