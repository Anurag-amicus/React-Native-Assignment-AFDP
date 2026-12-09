import { fireEvent, render, screen } from "@testing-library/react-native";
import { CartItemCard } from "@/components/cart/CartItemCard";
import { EmptyCartState } from "@/components/cart/EmptyCartState";
import { OrderSummaryCard } from "@/components/cart/OrderSummaryCard";
import QuantitySelector from "@/components/common/QuantitySelector";
import type { CartItem } from "@/types/cart";

const SAMPLE_CART_ITEM: CartItem = {
  id: 202,
  name: "Mechanical Keyboard",
  category: "electronics",
  price: 2500,
  imageUrl: "https://example.com/keyboard.png",
  quantity: 2,
};

describe("Cart UI Components", () => {
  it("QuantitySelector invokes onChange within bounds and respects min/max", async () => {
    const onChange = jest.fn();
    const { rerender } = await render(
      <QuantitySelector quantity={1} min={1} max={5} onChange={onChange} />
    );

    await fireEvent.press(screen.getByLabelText("Decrease quantity"));
    expect(onChange).not.toHaveBeenCalled();

    await fireEvent.press(screen.getByLabelText("Increase quantity"));
    expect(onChange).toHaveBeenCalledWith(2);

    await rerender(
      <QuantitySelector quantity={5} min={1} max={5} onChange={onChange} />
    );
    onChange.mockClear();

    await fireEvent.press(screen.getByLabelText("Increase quantity"));
    expect(onChange).not.toHaveBeenCalled();

    await fireEvent.press(screen.getByLabelText("Decrease quantity"));
    expect(onChange).toHaveBeenCalledWith(4);
  });

  it("EmptyCartState renders message and calls onStartShopping when pressed", async () => {
    const onStartShopping = jest.fn();
    await render(<EmptyCartState onStartShopping={onStartShopping} />);

    expect(screen.getByText("Your Cart is Empty")).toBeTruthy();

    await fireEvent.press(screen.getByLabelText("Start Shopping"));
    expect(onStartShopping).toHaveBeenCalledTimes(1);
  });

  it("OrderSummaryCard shows paid delivery and FREE delivery states accurately", async () => {
    const { rerender } = await render(
      <OrderSummaryCard subtotal={1500} shippingCost={99} total={1599} />
    );

    expect(screen.getByText("Order Summary")).toBeTruthy();
    expect(screen.getByText("₹1,500")).toBeTruthy();
    expect(screen.getByText("₹99")).toBeTruthy();
    expect(screen.getByText("₹1,599")).toBeTruthy();

    await rerender(<OrderSummaryCard subtotal={5000} shippingCost={0} total={5000} />);

    expect(screen.getByText("FREE")).toBeTruthy();
    expect(screen.getAllByText("₹5,000")).toHaveLength(2);
  });

  it("CartItemCard renders line total and invokes onQuantityChange", async () => {
    const onQuantityChange = jest.fn();
    const onRemove = jest.fn();

    await render(
      <CartItemCard
        item={SAMPLE_CART_ITEM}
        onQuantityChange={onQuantityChange}
        onRemove={onRemove}
      />
    );

    expect(screen.getByText("Mechanical Keyboard")).toBeTruthy();
    expect(screen.getByText("electronics")).toBeTruthy();
    expect(screen.getByText("₹5,000")).toBeTruthy();

    await fireEvent.press(screen.getByLabelText("Increase quantity"));
    expect(onQuantityChange).toHaveBeenCalledWith(202, 3);
  });

  it("CartItemCard invokes onRemove with item id and name", async () => {
    const onQuantityChange = jest.fn();
    const onRemove = jest.fn();

    await render(
      <CartItemCard
        item={SAMPLE_CART_ITEM}
        onQuantityChange={onQuantityChange}
        onRemove={onRemove}
      />
    );

    await fireEvent.press(screen.getByLabelText("Remove Mechanical Keyboard"));
    expect(onRemove).toHaveBeenCalledWith(202, "Mechanical Keyboard");
  });
});
