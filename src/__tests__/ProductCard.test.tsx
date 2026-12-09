import { Alert, Text } from "react-native";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { useRouter } from "expo-router";
import { ProductCard } from "@/components/products/ProductCard";
import { CartProvider } from "@/context/CartContext";
import { useCartState } from "@/hooks/useCart";
import type { Product } from "@/types/product";

const SAMPLE_PRODUCT: Product = {
  id: 101,
  name: "Wireless Headphones",
  category: "electronics",
  price: 1500,
  rating: 4.5,
  imageUrl: "https://example.com/headphones.png",
};

function CartProbe() {
  const { items, totalItems, subtotal } = useCartState();
  const firstQty = items[0]?.quantity ?? 0;

  return (
    <>
      <Text testID="probe-total-items">{totalItems}</Text>
      <Text testID="probe-first-qty">{firstQty}</Text>
      <Text testID="probe-subtotal">{subtotal}</Text>
    </>
  );
}

async function renderProductCard(product: Product = SAMPLE_PRODUCT) {
  return render(
    <CartProvider>
      <ProductCard {...product} />
      <CartProbe />
    </CartProvider>
  );
}

describe("ProductCard", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("renders product details, rating, and formatted INR price", async () => {
    await renderProductCard();

    expect(screen.getByText("Wireless Headphones")).toBeTruthy();
    expect(screen.getByText("electronics")).toBeTruthy();
    expect(screen.getByText("4.5")).toBeTruthy();
    expect(screen.getByText("₹1,500")).toBeTruthy();
  });

  it("updates total price when quantity stepper changes and disables minus at minimum", async () => {
    await renderProductCard();

    const decreaseBtn = screen.getByLabelText("Decrease quantity");
    const increaseBtn = screen.getByLabelText("Increase quantity");

    expect(decreaseBtn.props.accessibilityState).toEqual({ disabled: true });

    await fireEvent.press(increaseBtn);

    expect(screen.getByText("₹3,000")).toBeTruthy();
    expect(decreaseBtn.props.accessibilityState).toEqual({ disabled: false });

    await fireEvent.press(decreaseBtn);
    expect(screen.getByText("₹1,500")).toBeTruthy();
  });

  it("adds selected quantity to CartContext, alerts the user, and resets quantity", async () => {
    const alertSpy = jest.spyOn(Alert, "alert").mockImplementation(() => {});
    await renderProductCard();

    const increaseBtn = screen.getByLabelText("Increase quantity");
    await fireEvent.press(increaseBtn);
    await fireEvent.press(increaseBtn);

    expect(screen.getByText("₹4,500")).toBeTruthy();

    await fireEvent.press(
      screen.getByLabelText("Add 3 of Wireless Headphones to cart")
    );

    expect(screen.getByTestId("probe-total-items").props.children).toBe(1);
    expect(screen.getByTestId("probe-first-qty").props.children).toBe(3);
    expect(screen.getByTestId("probe-subtotal").props.children).toBe(4500);
    expect(alertSpy).toHaveBeenCalledWith(
      "Added to Cart",
      "3 × Wireless Headphones\nTotal: ₹4,500",
      [{ text: "OK" }]
    );
    expect(screen.getByText("₹1,500")).toBeTruthy();
  });

  it("navigates to the product detail route when pressed", async () => {
    const router = useRouter();
    await renderProductCard();

    await fireEvent.press(
      screen.getByLabelText("View details for Wireless Headphones")
    );

    expect(router.push).toHaveBeenCalledWith({
      pathname: "/product/[id]",
      params: { id: "101" },
    });
  });
});
