import uuid from "react-native-uuid";
import { UpdateUserDTO, UserDTO } from "../dto/dto.user";
import { IUserService } from "../interface/service.interface.user";

export class UserServiceStub implements IUserService {
  private readonly users: UserDTO[] = [
    {
      Id: "1",
      Name: "Alice",
      Age: 28,
      Height: 165,
      Weight: 58,
      Sexe: false,
      ProfilePict: "alice.png",
      NbSessionPerWeek: 3,
      Goal: "Perdre du poids",
      HealthProblems: [],
      Sport: ["YOGA"],
      SleepLevel: "GOOD",
      SportLevel: "BEGINNER",
      Email: "test@1.com",
    },
    { Id: "2", Email: "test@2.com" },
    {
      Id: "3",
      Email: "test@3.com",
      Name: "Charlie",
      Age: 22,
      Height: 172,
      Weight: 70,
      Sexe: true,
      ProfilePict: "charlie.png",
      NbSessionPerWeek: 2,
      Goal: "Se remettre en forme",
      HealthProblems: [],
      Sport: ["BIKING"],
      SleepLevel: "GOOD",
      SportLevel: "BEGINNER",
    },
    {
      Id: "4",
      Email: "test@4.com",
      Name: "Diana",
      Age: 31,
      Height: 160,
      Weight: 55,
      Sexe: false,
      ProfilePict: "diana.png",
      NbSessionPerWeek: 5,
      Goal: "Préparer un marathon",
      HealthProblems: [],
      SleepLevel: "GOOD",
      SportLevel: "VERY_SPORTY",
    },
    {
      Id: "5",
      Email: "test@5.com",
      Name: "Ethan",
      Age: 40,
      Height: 180,
      Weight: 88,
      Sexe: true,
      ProfilePict: "ethan.png",
      NbSessionPerWeek: 1,
      Goal: "Maintenir sa forme",
      HealthProblems: ["MIGRAINE"],
      Sport: ["WALKING"],
      SleepLevel: "BAD",
      SportLevel: "SPORTY",
    },
  ];

  async login(email: string, password: string): Promise<UserDTO> {
    const user = this.users.find(
      (x) => x.Email === email && password === "password"
    );

    if (!user) {
      throw new Error("User not found.");
    }

    return user;
  }

  register(email: string, password: string): Promise<UserDTO> {
    const user: UserDTO = {
      Id: uuid.v4(),
      Email: email,
    };
    this.users.push(user);
    return Promise.resolve(user);
  }

  async updateUser(user: UpdateUserDTO) {
    const index = this.users.findIndex((x) => x.Id === user.Id);
    this.users[index] = user as UserDTO;
  }
}
