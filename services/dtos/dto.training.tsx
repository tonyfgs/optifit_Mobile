import { ECategory } from "@/enums/enum.category";
import { EGoal } from "@/enums/enum.goal";
import { ETarget } from "@/enums/enum.target";

export interface ExerciceDTO {
  id: string;
  name: string;
  exerciceTemplateId: string;
  duration: number;
  nbSets: number;
  nbReps: number;
  restingTime: number;
  weight: number;
  isDone: boolean;
  sessionId: string;
  name_Template: string;
  description_Template: string;
  imageUrl_Template: string;
  videoUrl_Template: string;
  target_Template: ETarget;
}

export interface SessionDTO {
  id: string;
  name: string;
  day: number;
  trainingProgramId: string;
  exercices: ExerciceDTO[];
}

export interface TrainingDTO {
  id: string;
  lang: string;
  name: string;
  weekDuration: number;
  nbDays: number;
  ownerId: string;
  goal: EGoal;
  difficulty: string;
  sessions: SessionDTO[];
}

export interface CreateSessionDTO {
  name: string;
  description: string;
  category: ECategory;
  exercices: ExerciceDTO[];
}

export interface CreateTrainingDTO {
  name: string;
  description: string;
  category: ECategory;
  exercices: ExerciceDTO[];
}

export interface UpdateTrainingDTO {
  id: string;
  name?: string;
  description?: string;
  category?: ECategory;
  exercices?: ExerciceDTO[];
}

export function getSessionDuration(exercices: ExerciceDTO[]): number {
  let duration = 0;
  exercices.forEach((x) => (duration += x.duration));

  return duration;
}

export function getSessionSets(exercices: ExerciceDTO[]): number {
  let sets = 0;
  exercices.forEach((x) => (sets += x.nbSets));

  return sets;
}

export function getSessionReps(exercices: ExerciceDTO[]): number {
  let reps = 0;
  exercices.forEach((x) => (reps += x.nbReps));

  return reps;
}

export function getTargets(exercices: ExerciceDTO[]): string[] {
  const targets = new Set<ETarget>();

  exercices.forEach((x) => {
    if (x) targets.add(x.target_Template);
  });

  return Array.from(targets);
}
