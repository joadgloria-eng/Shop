import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CartUiState {
  sessionId: string;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
}

function createSessionId() {
  return crypto.randomUUID();
}

export const useCartStore = create<CartUiState>()(
  persist(
    (set) => ({
      sessionId: createSessionId(),
      isDrawerOpen: false,
      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false })
    }),
    { name: "volt-cart-session", partialize: (state) => ({ sessionId: state.sessionId }) }
  )
);
