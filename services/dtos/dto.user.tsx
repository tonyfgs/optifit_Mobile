import { EHealthProblem } from "@/enums/enum.health-problem";
import { ESleepLevel } from "@/enums/enum.sleep-level";
import { ESport } from "@/enums/enum.sport";
import { ESportLevel } from "@/enums/enum.sport-level";

export interface UserDTO {
  id: string;
  email: string;
  name?: string;
  surname?: string;
  age?: number;
  weight?: number;
  height?: number;
  sexe?: boolean; // true = Male, false = Female
  profilePict?: string;
  nbSessionWeek?: number;
  goal?: string;
  sleepLevel?: ESleepLevel;
  sportLevel?: ESportLevel;
  sports?: ESport[];
  healthProblems?: EHealthProblem[];
  program?: string;
}

export interface UpdateUserDTO {
  id?: string;
  email?: string;
  name?: string;
  surname?: string;
  age?: number;
  weight?: number;
  height?: number;
  sexe?: boolean; // true = Male, false = Female
  profilePict?: string;
  nbSessionWeek?: number;
  goal?: string;
  sleepLevel?: ESleepLevel;
  sportLevel?: ESportLevel;
  sports?: ESport[];
  healthProblems?: EHealthProblem[];
  program?: string;
}

export function isQuizDone(user: UserDTO): boolean {
  return (
    user.name !== undefined &&
    user.surname !== undefined &&
    user.age !== 0 &&
    user.age !== undefined &&
    user.height !== 0 &&
    user.height !== undefined &&
    user.weight !== 0 &&
    user.weight !== undefined &&
    user.sexe !== undefined &&
    user.nbSessionWeek !== 0 &&
    user.goal !== undefined &&
    user.goal !== "NONE" &&
    // user.healthProblems !== 0 &&
    user.sports !== undefined &&
    user.sports.length > 0 &&
    user.sleepLevel !== "NONE" &&
    user.sleepLevel !== undefined &&
    user.sportLevel !== "NONE" &&
    user.sportLevel !== undefined
  );
}
