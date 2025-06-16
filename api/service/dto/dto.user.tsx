import { EHealthProblem } from "@/enum/enum.health-problem";
import { ESleepLevel } from "@/enum/enum.sleep-level";
import { ESport } from "@/enum/enum.sport";
import { ESportLevel } from "@/enum/enum.sport-level";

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
