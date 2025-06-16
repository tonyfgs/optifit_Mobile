import { SessionDTO } from "@/api/service/dto/dto.training";
import { create } from "zustand/react";

type State = {
  selectedSession: SessionDTO | null;
  setSession: (session: SessionDTO) => void;
};

export const useSessionStore = create<State>((set) => ({
  selectedSession: null,
  setSession: (session: SessionDTO) => set({ selectedSession: session }),
}));
