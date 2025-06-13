import uuid from "react-native-uuid";
import { AccountDTO } from "../../dto/dto.identity";
import { IIdentityService } from "../../interface/service.interface.identity";
import { identities } from "../data/stub.data.identities";

export class IdentityServiceStub implements IIdentityService {
  async login(account: AccountDTO): Promise<AccountDTO> {
    const identity = identities.find(
      (x) => x.Id === account.Id && account.Password === x.Password
    );

    if (!identity) {
      throw new Error("User not found.");
    }

    return identity;
  }

  register(account: AccountDTO): Promise<AccountDTO> {
    const identity: AccountDTO = {
      Id: uuid.v4(),
      Password: account.Password,
    };

    identities.push(identity);
    return Promise.resolve(identity);
  }
}
