import { create } from "zustand";
import type { FinderAnswers } from "@/types";

interface FinderState {
  step: number;
  answers: FinderAnswers;
  setAnswer: <K extends keyof FinderAnswers>(key: K, value: FinderAnswers[K]) => void;
  next: () => void;
  back: () => void;
  reset: () => void;
}

const initialAnswers: FinderAnswers = {
  style: null,
  usage: null,
  couleur: null,
  budget: null,
  pointure: null
};

export const useFinderStore = create<FinderState>((set) => ({
  step: 0,
  answers: initialAnswers,
  setAnswer: (key, value) => set((state) => ({ answers: { ...state.answers, [key]: value } })),
  next: () => set((state) => ({ step: Math.min(state.step + 1, 4) })),
  back: () => set((state) => ({ step: Math.max(state.step - 1, 0) })),
  reset: () => set({ step: 0, answers: initialAnswers })
}));
