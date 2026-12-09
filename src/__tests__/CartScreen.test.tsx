import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert, type AlertButton } from "react-native";
import { act, fireEvent, render, screen } from "@testing-library/react-native";
import { useRouter } from "expo-router";
import CartScreen from "@/app/(tabs)/cart";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import type { CartItem } from "@/types/cart";

const CART_STORAGE_KEY = "@online_express_cart";

const SINGLE_ITEM: CartItem = {
  id: 301,
  name: "Running Shoes",
  category: "footwear",
  price: 2500,
  imageUrl: "https://example.com/shoes.png",
  quantity: 1,
};

async function renderCartScreen() {
  return render(
    <AuthProvider>
      <CartProvider>
        <CartScreen />
      </CartProvider>
    </AuthProvider>
  );
}

describe("CartScreen", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("renders empty cart state and navigates to explore on Start Shopping", async () => {
    const router = useRouter();
    await renderCartScreen();

    const startBtn = await screen.findByLabelText("Start Shopping");
    expect(screen.getByText("Your Cart is Empty")).toBeTruthy();

    await fireEvent.press(startBtn);
    expect(router.push).toHaveBeenCalledWith("/explore");
  });

  it("renders hydrated cart items with subtotal and standard delivery charge", async () => {
    await AsyncStorage.setItem(CART_STORAGE_KEY, JSON.stringify([SINGLE_ITEM]));
    await renderCartScreen();

    expect(await screen.findByText("Shopping Cart")).toBeTruthy();
    expect(screen.getByText("1 item")).toBeTruthy();
    expect(screen.getByText("Running Shoes")).toBeTruthy();
    expect(screen.getAllByText("₹2,500")).toHaveLength(2);
    expect(screen.getByText("₹99")).toBeTruthy();
    expect(screen.getAllByText("₹2,599")).toHaveLength(2);
  });

  it("updates quantity and recalculates totals to FREE delivery above ₹4,000", async () => {
    await AsyncStorage.setItem(CART_STORAGE_KEY, JSON.stringify([SINGLE_ITEM]));
    await renderCartScreen();

    await screen.findByText("Shopping Cart");

    await fireEvent.press(screen.getByLabelText("Increase quantity"));

    expect(screen.getByText("1 item")).toBeTruthy();
    expect(screen.getByText("FREE")).toBeTruthy();
    expect(screen.getAllByText("₹5,000")).toHaveLength(4);
  });

  it("removes item after confirming removal alert and shows empty state", async () => {
    const alertSpy = jest.spyOn(Alert, "alert").mockImplementation(() => {});
    await AsyncStorage.setItem(CART_STORAGE_KEY, JSON.stringify([SINGLE_ITEM]));
    await renderCartScreen();

    await screen.findByText("Shopping Cart");
    await fireEvent.press(screen.getByLabelText("Remove Running Shoes"));

    expect(alertSpy).toHaveBeenCalledWith(
      "Remove Item",
      "Remove Running Shoes from your cart?",
      expect.arrayContaining([
        expect.objectContaining({ text: "Cancel", style: "cancel" }),
        expect.objectContaining({ text: "Remove", style: "destructive" }),
      ])
    );

    const buttons = alertSpy.mock.calls[0]?.[2];
    const removeAction = buttons?.find((btn: AlertButton) => btn.text === "Remove");

    await act(async () => {
      removeAction?.onPress?.();
    });

    expect(await screen.findByText("Your Cart is Empty")).toBeTruthy();
  });

  it("redirects unauthenticated user to login when proceeding to checkout", async () => {
    const router = useRouter();
    await AsyncStorage.setItem(CART_STORAGE_KEY, JSON.stringify([SINGLE_ITEM]));
    await renderCartScreen();

    await screen.findByText("Shopping Cart");
    await fireEvent.press(screen.getByLabelText("Proceed to checkout"));

    expect(router.push).toHaveBeenCalledWith("/login");
  });
});
