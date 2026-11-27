export type ShippingMethodId = "standard" | "express" | "overnight";

export interface ShippingMethodOption {
  id: ShippingMethodId;
  label: string;
  eta: string;
  description: string;
  price: number;
}

export interface ShippingFormValues {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  city: string;
  state: string;
  postalCode: string;
  shippingMethod: ShippingMethodId;
}

export type ShippingFormErrors = Partial<
  Record<keyof ShippingFormValues, string>
>;

export const SHIPPING_METHODS: ShippingMethodOption[] = [
  {
    id: "standard",
    label: "Standard Delivery",
    eta: "4–6 business days",
    description: "Free on orders above ₹4,000",
    price: 99,
  },
  {
    id: "express",
    label: "Express Delivery",
    eta: "2–3 business days",
    description: "Priority air & tracked shipping",
    price: 199,
  },
  {
    id: "overnight",
    label: "Overnight Delivery",
    eta: "Next business day",
    description: "Guaranteed next-day doorstep delivery",
    price: 349,
  },
];

export function getShippingCost(
  methodId: ShippingMethodId,
  subtotal: number
): number {
  if (subtotal === 0) return 0;
  if (methodId === "standard") {
    return subtotal > 4000 ? 0 : 99;
  }
  const found = SHIPPING_METHODS.find((m) => m.id === methodId);
  return found ? found.price : 99;
}

