import { useContext, useMemo } from "react";
import { CartActionsContext, CartStateContext } from "@/context/CartContext";
import type {
  CartActionsContextValue,
  CartContextValue,
  CartStateContextValue,
} from "@/types/cart";

export function useCartState(): CartStateContextValue {
  const context = useContext(CartStateContext);
  if (!context) {
    throw new Error("useCartState must be used within a CartProvider");
  }
  return context;
}

export function useCartActions(): CartActionsContextValue {
  const context = useContext(CartActionsContext);
  if (!context) {
    throw new Error("useCartActions must be used within a CartProvider");
  }
  return context;
}

export function useCart(): CartContextValue {
  const state = useCartState();
  const actions = useCartActions();

  return useMemo(() => ({ ...state, ...actions }), [state, actions]);
}
