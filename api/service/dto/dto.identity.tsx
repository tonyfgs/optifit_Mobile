import { EHealthProblem } from "@/enum/enum.health-problem";
import { ESleepLevel } from "@/enum/enum.sleep-level";
import { ESport } from "@/enum/enum.sport";
import { ESportLevel } from "@/enum/enum.sport-level";

export type UserDTO = {
  Id: string;
  Email: string;
  Name?: string;
  Age?: number;
  Weight?: number;
  Height?: number;
  Sexe?: boolean; // true = Male, false = Female
  ProfilePict?: string;
  NbSessionPerWeek?: number;
  Goal?: string;
  SleepLevel?: ESleepLevel;
  SportLevel?: ESportLevel;
  Sport?: ESport[];
  HealthProblems?: EHealthProblem[];
};

export type UpdateUserDTO = {
  Id?: string;
  Email?: string;
  Name?: string;
  Age?: number;
  Weight?: number;
  Height?: number;
  Sexe?: boolean; // true = Male, false = Female
  ProfilePict?: string;
  NbSessionPerWeek?: number;
  Goal?: string;
  SleepLevel?: ESleepLevel;
  SportLevel?: ESportLevel;
  Sport?: ESport[];
  HealthProblems?: EHealthProblem[];
};

export type AccountDTO = {
  Id: string;
  Password: string;
};
