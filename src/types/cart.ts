import type { Product } from "@/types/product";

export type CartProduct = Pick<
  Product,
  "id" | "name" | "category" | "price" | "imageUrl"
>;

export interface CartItem extends CartProduct {
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  isHydrated: boolean;
}

export type CartAction =
  | { type: "HYDRATE_CART"; payload: CartItem[] }
  | { type: "ADD_ITEM"; payload: { product: CartProduct; quantity: number } }
  | { type: "UPDATE_QUANTITY"; payload: { id: number; quantity: number } }
  | { type: "REMOVE_ITEM"; payload: { id: number } }
  | { type: "CLEAR_CART" };

export interface CartStateContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
}

export interface CartActionsContextValue {
  addItem: (product: CartProduct, quantity?: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  removeItem: (id: number) => void;
  clearCart: () => void;
}

export type CartContextValue = CartStateContextValue & CartActionsContextValue;

