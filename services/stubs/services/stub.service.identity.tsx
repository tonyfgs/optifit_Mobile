import uuid from "react-native-uuid";
import { AccountDTO } from "../../dtos/dto.identity";
import { IIdentityService } from "../../interfaces/service.interface.identity";
import { identities } from "../data/stub.data.identities";

export class IdentityServiceStub implements IIdentityService {
  async login(account: AccountDTO): Promise<AccountDTO> {
    const identity = identities.find(
      (x) => x.id === account.id && account.password === x.password
    );

    if (!identity) {
      throw new Error("User not found.");
    }

    return identity;
  }

  register(account: AccountDTO): Promise<AccountDTO> {
    const identity: AccountDTO = {
      id: uuid.v4(),
      password: account.password,
    };

    identities.push(identity);
    return Promise.resolve(identity);
  }
}
