import { setItemAsync } from "expo-secure-store";
import { AccountDTO } from "../dto/dto.identity";
import { IIdentityService } from "../interface/service.interface.identity";
import { AbstractServiceApi } from "./common/service.api.abstract";
import {
  ACCESS_TOKEN_PATH,
  ENDPOINTS,
  REFRESH_TOKEN_PATH,
} from "./common/service.api.constant";

export class IdentityServiceApi
  extends AbstractServiceApi
  implements IIdentityService
{
  async register(account: AccountDTO): Promise<AccountDTO> {
    const data = await this.request(`${ENDPOINTS.IDENTITY}`, {
      method: "POST",
      body: account,
    });
    return data;
  }

  async login(account: AccountDTO): Promise<AccountDTO> {
    const data = await this.request(`${ENDPOINTS.IDENTITY}`, {
      method: "GET",
      body: account,
    });

    if (!data.ok) throw new Error(`Auth failed: ${data.status}`);
    const json = await data.json();

    await setItemAsync(ACCESS_TOKEN_PATH, json.access_token);
    await setItemAsync(REFRESH_TOKEN_PATH, json.refresh_token);

    return json;
  }
}
