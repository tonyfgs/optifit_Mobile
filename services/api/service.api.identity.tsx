import { LoginDTO, RegisterDTO } from "../dtos/dto.identity";
import { UserDTO } from "../dtos/dto.user";
import { IIdentityService } from "../interfaces/service.interface.identity";

export class IdentityServiceApi implements IIdentityService {
  private readonly URL = "https://identitysvc.duckdns.org/api";

  async register(dto: RegisterDTO): Promise<boolean> {
    const response = await fetch(`${this.URL}/RegisterApi`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dto),
    });

    if (response.status !== 201) {
      throw new Error(
        `Erreur lors de la création de compte: ${response.statusText}`
      );
    }

    return true;
  }

  async login(dto: LoginDTO): Promise<UserDTO> {
    const response = await fetch(`${this.URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dto),
    });

    if (response.status !== 200) {
      throw new Error(`Erreur lors de la connexion: ${response.statusText}`);
    }

    return await response.json();
  }
}
