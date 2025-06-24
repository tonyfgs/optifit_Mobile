import { UpdateUserDTO, UserDTO } from "../dtos/dto.user";
import { IUserService } from "../interfaces/service.interface.user";

export class UserServiceApi implements IUserService {
  private readonly URL = "https://usersvc.duckdns.org/api/users";

  async getByEmail(email: string): Promise<UserDTO> {
    const response = await fetch(`${this.URL}/${email}`);

    if (response.status !== 200) {
      throw new Error(
        `Erreur lors de la récupération des infos utilisateur: ${response.statusText}`
      );
    }

    return await response.json();
  }

  async updateUser(user: UpdateUserDTO): Promise<UserDTO> {
    console.log(user);
    const response = await fetch(`${this.URL}/${user.email}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });

    console.log(response);

    // if (response.status !== 200) {
    //   throw new Error(
    //     `Erreur lors de la prise en compte des modifications: ${response.statusText}`
    //   );
    // }

    return await response.json();
  }
}
