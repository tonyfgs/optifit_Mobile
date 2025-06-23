import { LoginDTO, RegisterDTO } from "@/services/dtos/dto.identity";
import { UserDTO } from "@/services/dtos/dto.user";
import { v4 } from "react-native-uuid/dist/v4";
import { IIdentityService } from "../../interfaces/service.interface.identity";
import { identities } from "../data/stub.data.identities";
import { users } from "../data/stub.data.users";

export class IdentityServiceStub implements IIdentityService {
  async login(account: LoginDTO): Promise<UserDTO> {
    const identity = identities.find(
      (x) => x.email === account.email && account.password === x.password
    );

    if (!identity) {
      throw new Error("User not found.");
    }

    return identity;
  }

  register(account: RegisterDTO): Promise<boolean> {
    if (users.find((x) => x.email === account.email))
      throw new Error("Already registered");

    users.push({
      id: v4(),
      email: account.email,
    });

    return Promise.resolve(true);
  }
}
