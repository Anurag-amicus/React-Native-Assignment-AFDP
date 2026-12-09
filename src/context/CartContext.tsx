import {
  createContext,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type {
  CartAction,
  CartActionsContextValue,
  CartItem,
  CartProduct,
  CartState,
  CartStateContextValue,
} from "@/types/cart";

const CART_STORAGE_KEY = "@online_express_cart";
const MAX_ITEM_QUANTITY = 20;

const INITIAL_CART_STATE: CartState = {
  items: [],
  isHydrated: false,
};

export const CartStateContext = createContext<CartStateContextValue | null>(null);
export const CartActionsContext = createContext<CartActionsContextValue | null>(
  null
);

function clampQuantity(qty: number): number {
  return Math.min(MAX_ITEM_QUANTITY, Math.max(1, qty));
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "HYDRATE_CART":
      return {
        items: action.payload,
        isHydrated: true,
      };

    case "ADD_ITEM": {
      const { product, quantity } = action.payload;
      const existing = state.items.find((item) => item.id === product.id);
      const nextItems = existing
        ? state.items.map((item) =>
            item.id === product.id
              ? { ...item, quantity: clampQuantity(item.quantity + quantity) }
              : item
          )
        : [
            ...state.items,
            { ...product, quantity: clampQuantity(quantity) },
          ];
      return { ...state, items: nextItems };
    }

    case "UPDATE_QUANTITY": {
      const { id, quantity } = action.payload;
      const nextItems =
        quantity <= 0
          ? state.items.filter((item) => item.id !== id)
          : state.items.map((item) =>
              item.id === id
                ? { ...item, quantity: clampQuantity(quantity) }
                : item
            );
      return { ...state, items: nextItems };
    }

    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload.id),
      };

    case "CLEAR_CART":
      return {
        ...state,
        items: [],
      };

    default:
      return state;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, INITIAL_CART_STATE);
  const { items, isHydrated } = state;

  useEffect(() => {
    let isMounted = true;

    async function loadCart() {
      let loadedItems: CartItem[] = [];
      try {
        const stored = await AsyncStorage.getItem(CART_STORAGE_KEY);
        if (stored) {
          const parsed: unknown = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            loadedItems = parsed as CartItem[];
          }
        }
      } catch (err) {
        console.warn("Failed to load cart from AsyncStorage:", err);
      } finally {
        if (isMounted) {
          dispatch({ type: "HYDRATE_CART", payload: loadedItems });
        }
      }
    }

    loadCart();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    AsyncStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items)).catch(
      (err) => {
        console.warn("Failed to save cart to AsyncStorage:", err);
      }
    );
  }, [items, isHydrated]);

  const addItem = useCallback((product: CartProduct, quantity = 1) => {
    dispatch({ type: "ADD_ITEM", payload: { product, quantity } });
  }, []);

  const updateQuantity = useCallback((id: number, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } });
  }, []);

  const removeItem = useCallback((id: number) => {
    dispatch({ type: "REMOVE_ITEM", payload: { id } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "CLEAR_CART" });
  }, []);

  const totalItems = items.length;

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const stateValue = useMemo<CartStateContextValue>(
    () => ({
      items,
      totalItems,
      subtotal,
    }),
    [items, totalItems, subtotal]
  );

  const actionsValue = useMemo<CartActionsContextValue>(
    () => ({
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [addItem, updateQuantity, removeItem, clearCart]
  );

  return (
    <CartActionsContext.Provider value={actionsValue}>
      <CartStateContext.Provider value={stateValue}>
        {children}
      </CartStateContext.Provider>
    </CartActionsContext.Provider>
  );
}
