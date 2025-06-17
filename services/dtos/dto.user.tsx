import { EHealthProblem } from "@/enums/enum.health-problem";
import { ESleepLevel } from "@/enums/enum.sleep-level";
import { ESport } from "@/enums/enum.sport";
import { ESportLevel } from "@/enums/enum.sport-level";

export interface UserDTO {
  id: string;
  email: string;
  name?: string;
  age?: number;
  weight?: number;
  height?: number;
  sexe?: boolean; // true = Male, false = Female
  profilePict?: string;
  nbSessionPerWeek?: number;
  goal?: string;
  sleepLevel?: ESleepLevel;
  sportLevel?: ESportLevel;
  sport?: ESport[];
  healthProblems?: EHealthProblem[];
}

export interface UpdateUserDTO {
  id?: string;
  email?: string;
  Name?: string;
  age?: number;
  weight?: number;
  height?: number;
  sexe?: boolean; // true = Male, false = Female
  profilePict?: string;
  nbSessionPerWeek?: number;
  goal?: string;
  sleepLevel?: ESleepLevel;
  sportLevel?: ESportLevel;
  sport?: ESport[];
  healthProblems?: EHealthProblem[];
}

export interface RegisterDTO {}

export function isQuizDone(user: UserDTO): boolean {
  return (
    user.name !== undefined &&
    user.age !== undefined &&
    user.height !== undefined &&
    user.weight !== undefined &&
    user.sexe !== undefined &&
    user.nbSessionPerWeek !== undefined &&
    user.goal !== undefined &&
    // user.healthProblems !== undefined &&
    user.sport !== undefined &&
    user.sleepLevel !== undefined &&
    user.sportLevel !== undefined
  );
}
