import { setItemAsync } from "expo-secure-store";
import { UpdateUserDTO, UserDTO } from "../dto/dto.user";
import { IUserService } from "../interface/service.interface.user";
import { AbstractServiceApi } from "./service.api.abstract";
import {
  ACCESS_TOKEN_PATH,
  CLIENT_SECRET,
  IDP_URL,
  REFRESH_TOKEN_PATH,
  SCOPES,
} from "./service.api.constant";

export class UserServiceApi extends AbstractServiceApi implements IUserService {
  updateUser(user: UpdateUserDTO): void {
    throw new Error("Method not implemented.");
  }
  async login(email: string, password: string): Promise<UserDTO> {
    const body = new URLSearchParams({
      grant_type: "password",
      client_id: email,
      client_secret: CLIENT_SECRET,
      email,
      password,
      scope: SCOPES,
    });

    const res = await fetch(`${IDP_URL}/connect/token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });

    if (!res.ok) throw new Error(`Auth failed: ${res.status}`);
    const json = await res.json();

    await setItemAsync(ACCESS_TOKEN_PATH, json.access_token);
    await setItemAsync(REFRESH_TOKEN_PATH, json.refresh_token);

    return json;
  }
}
