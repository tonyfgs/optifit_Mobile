import { ECategory } from "@/enums/enum.category";
import { ETarget } from "@/enums/enum.target";

export interface ExerciceDTO {
  id: string;
  name: string;
  description: string;
  target: ETarget;
  image: string;
  video: string;
  duration: number;
  nbSet: number;
  restTime: number;
  nbRep: number;
  weight?: number;
  passed: boolean;
}

export interface SessionDTO {
  id: string;
  name: string;
  description: string;
  day: number;
  category: ECategory;
  exercices: ExerciceDTO[];
}

export interface TrainingDTO {
  id: string;
  name: string;
  description: string;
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
  exercices.forEach((x) => (sets += x.nbSet));

  return sets;
}

export function getSessionReps(exercices: ExerciceDTO[]): number {
  let reps = 0;
  exercices.forEach((x) => (reps += x.nbRep));

  return reps;
}

export function getTargets(exercices: ExerciceDTO[]): string[] {
  const targets = new Set<ETarget>();

  exercices.forEach((x) => {
    targets.add(x.target);
  });

  return Array.from(targets);
}
