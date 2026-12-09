import type { ComponentProps } from "react";
import type { Ionicons } from "@react-native-vector-icons/ionicons";
import type { CartItem } from "@/types/cart";

type IoniconsName = ComponentProps<typeof Ionicons>["name"];

export type OrderStatus = "Processing" | "Shipped" | "Delivered" | "Cancelled";

export type OrderFilterStatus = "All" | OrderStatus;

export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatus;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  shippingLabel: string;
  total: number;
  recipientName: string;
  addressSummary: string;
}

export type NewOrderInput = Omit<Order, "createdAt" | "status">;

export const ORDER_STATUS_FILTERS: readonly OrderFilterStatus[] = [
  "All",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

export interface OrderStatusMeta {
  label: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  icon: IoniconsName;
}

export const ORDER_STATUS_META: Record<OrderStatus, OrderStatusMeta> = {
  Processing: {
    label: "Processing",
    bgColor: "#fff7ed",
    textColor: "#c2410c",
    borderColor: "#fed7aa",
    icon: "time-outline",
  },
  Shipped: {
    label: "Shipped",
    bgColor: "#eff6ff",
    textColor: "#1d4ed8",
    borderColor: "#bfdbfe",
    icon: "cube-outline",
  },
  Delivered: {
    label: "Delivered",
    bgColor: "#f0fdf4",
    textColor: "#15803d",
    borderColor: "#bbf7d0",
    icon: "checkmark-circle-outline",
  },
  Cancelled: {
    label: "Cancelled",
    bgColor: "#fef2f2",
    textColor: "#b91c1c",
    borderColor: "#fecaca",
    icon: "close-circle-outline",
  },
};

