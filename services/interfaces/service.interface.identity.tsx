import { LoginDTO, RegisterDTO } from "../dtos/dto.identity";
import { UserDTO } from "../dtos/dto.user";

export interface IIdentityService {
  register(account: RegisterDTO): Promise<boolean>;
  login(account: LoginDTO): Promise<UserDTO>;
}
