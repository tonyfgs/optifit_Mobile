import {
  ExerciceDTO,
  SessionDTO,
  TrainingDTO,
} from "@/services/dtos/dto.training";
import { create } from "zustand";

interface TrainingState {
  training: TrainingDTO | null;
  currentSessionPos: number;
  currentExercicePos: number;

  setTraining: (training: TrainingDTO) => void;
  setCurrentSessionPos: (pos: number) => void;
  setCurrentExercicePos: (pos: number) => void;

  getCurrentSession: () => SessionDTO | null;
  getCurrentExercice: () => ExerciceDTO | null;
}

export const useTrainingStore = create<TrainingState>((set, get) => ({
  training: null,
  currentSessionPos: 0,
  currentExercicePos: 0,

  setTraining: (training) =>
    set({ training, currentSessionPos: 0, currentExercicePos: 0 }),

  setCurrentSessionPos: (pos) =>
    set({ currentSessionPos: pos, currentExercicePos: 0 }),

  setCurrentExercicePos: (pos) => set({ currentExercicePos: pos }),

  getCurrentSession: () => {
    const { training, currentSessionPos } = get();
    return training?.sessions?.[currentSessionPos] ?? null;
  },

  getCurrentExercice: () => {
    const { training, currentSessionPos, currentExercicePos } = get();
    const session = training?.sessions?.[currentSessionPos];
    return session?.exercices?.[currentExercicePos] ?? null;
  },
}));
