"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { findProduct } from "@/data/catalog";

type Quantities = Record<string, number>;

type Cart = {
  quantities: Quantities;
  add: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
};

export const useCart = create<Cart>()(
  persist(
    (set, get) => ({
      quantities: {},
      add: (id) => get().setQuantity(id, (get().quantities[id] ?? 0) + 1),
      setQuantity: (id, quantity) =>
        set((state) => {
          const quantities = { ...state.quantities };
          if (quantity > 0) quantities[id] = quantity;
          else delete quantities[id];
          return { quantities };
        }),
    }),
    { name: "christa-florist-cart" },
  ),
);

export function cartItems(quantities: Quantities) {
  return Object.entries(quantities).flatMap(([id, quantity]) => {
    const product = findProduct(id);
    return product && Number.isSafeInteger(quantity) && quantity > 0 ? [{ product, quantity }] : [];
  });
}
