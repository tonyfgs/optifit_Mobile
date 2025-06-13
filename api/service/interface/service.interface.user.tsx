import { UpdateUserDTO, UserDTO } from "../dto/dto.user";

export interface IUserService {
  register(email: string, password: string): Promise<UserDTO>;
  login(email: string, password: string): Promise<UserDTO>;
  updateUser(user: UpdateUserDTO): void;
}
