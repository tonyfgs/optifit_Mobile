import { setItemAsync } from "expo-secure-store";
import { AccountDTO } from "../dtos/dto.identity";
import { IIdentityService } from "../interfaces/service.interface.identity";
import { AbstractServiceApi } from "./commons/service.api.abstract";

export class IdentityServiceApi
  extends AbstractServiceApi
  implements IIdentityService
{
  private readonly URL = "https://identitysvc.duckdns.org";

  async register(account: AccountDTO): Promise<AccountDTO> {
    const data = await this.request(`${URL}`, {
      method: "POST",
      body: account,
    });
    return data;
  }

  async login(account: AccountDTO): Promise<AccountDTO> {
    const data = await this.request(`${URL}`, {
      method: "GET",
      body: account,
    });

    if (!data.ok) throw new Error(`Auth failed: ${data.status}`);
    const json = await data.json();

    await setItemAsync(this.ACCESS_TOKEN_PATH, json.access_token);
    await setItemAsync(this.REFRESH_TOKEN_PATH, json.refresh_token);

    return json;
  }
}
