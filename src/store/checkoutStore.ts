import { create } from "zustand";
import type { ShippingInfoInput } from "@/lib/validators/checkout";

interface CheckoutState {
  shipping: ShippingInfoInput | null;
  setShipping: (shipping: ShippingInfoInput) => void;
  reset: () => void;
}

export const useCheckoutStore = create<CheckoutState>((set) => ({
  shipping: null,
  setShipping: (shipping) => set({ shipping }),
  reset: () => set({ shipping: null })
}));
