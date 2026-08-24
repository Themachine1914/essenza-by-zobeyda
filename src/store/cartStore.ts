import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "../types/product";
import type { CartLine } from "../types/cart";

interface CartState {
  lines: CartLine[];
  isOpen: boolean;
  addItem: (product: Product, qty?: number) => void;
  removeItem: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
  subtotal: () => number;
  itemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      isOpen: false,

      addItem: (product, qty = 1) => {
        set((state) => {
          const existing = state.lines.find((line) => line.product.id === product.id);
          if (existing) {
            return {
              lines: state.lines.map((line) =>
                line.product.id === product.id
                  ? { ...line, qty: line.qty + qty }
                  : line,
              ),
            };
          }
          return { lines: [...state.lines, { product, qty }] };
        });
      },

      removeItem: (productId) => {
        set((state) => ({
          lines: state.lines.filter((line) => line.product.id !== productId),
        }));
      },

      setQty: (productId, qty) => {
        if (qty <= 0) {
          get().removeItem(productId);
          return;
        }
        set((state) => ({
          lines: state.lines.map((line) =>
            line.product.id === productId ? { ...line, qty } : line,
          ),
        }));
      },

      clear: () => set({ lines: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((state) => ({ isOpen: !state.isOpen })),

      subtotal: () =>
        get().lines.reduce(
          (sum, line) => sum + (line.product.price ?? 0) * line.qty,
          0,
        ),

      itemCount: () => get().lines.reduce((sum, line) => sum + line.qty, 0),
    }),
    {
      name: "essenza-cart",
      partialize: (state) => ({ lines: state.lines }),
    },
  ),
);
