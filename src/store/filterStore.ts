import { create } from "zustand";
import type { ProductFilters } from "@/services/products";

interface FilterState extends ProductFilters {
  setFilters: (filters: Partial<ProductFilters>) => void;
  reset: () => void;
}

const initial: ProductFilters = { sort: "nouveautes" };

export const useFilterStore = create<FilterState>((set) => ({
  ...initial,
  setFilters: (filters) => set((state) => ({ ...state, ...filters })),
  reset: () => set({ ...initial })
}));
