import type { Product } from "@/types/product";

export type CartProduct = Pick<
  Product,
  "id" | "name" | "category" | "price" | "imageUrl"
>;

export interface CartItem extends CartProduct {
  quantity: number;
}

export interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  addItem: (product: CartProduct, quantity?: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  removeItem: (id: number) => void;
  clearCart: () => void;
}

