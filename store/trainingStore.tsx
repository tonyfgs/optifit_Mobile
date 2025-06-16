import { TrainingDTO } from "@/api/service/dto/dto.training";
import { create } from "zustand/react";

type State = {
  selectedTraining: TrainingDTO | null;
  setTraining: (training: TrainingDTO) => void;
};

export const useTrainingStore = create<State>((set) => ({
  selectedTraining: null,
  setTraining: (training: TrainingDTO) => set({ selectedTraining: training }),
}));
