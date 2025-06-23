import { UpdateUserDTO, UserDTO } from "../dtos/dto.user";

export interface IUserService {
  getByEmail(email: string): Promise<UserDTO>;
  updateUser(user: UpdateUserDTO): Promise<UserDTO>;
}
