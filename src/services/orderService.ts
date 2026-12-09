import AsyncStorage from "@react-native-async-storage/async-storage";
import seededOrders from "@/data/orders.json";
import type { NewOrderInput, Order } from "@/types/order";

const ORDER_KEY_PREFIX = "@online_express_orders_";

function getOrdersStorageKey(userId: number): string {
  return `${ORDER_KEY_PREFIX}${userId}`;
}

class OrderService {
  /** Loads user-scoped orders, initializing from seed data on first access. */
  async getOrders(userId: number): Promise<Order[]> {
    const key = getOrdersStorageKey(userId);

    try {
      const stored = await AsyncStorage.getItem(key);
      if (stored === null) {
        const initialOrders = seededOrders as Order[];
        await AsyncStorage.setItem(key, JSON.stringify(initialOrders));
        return initialOrders;
      }

      const parsed: unknown = JSON.parse(stored);
      return Array.isArray(parsed) ? (parsed as Order[]) : [];
    } catch (err) {
      console.warn("Failed to load orders from AsyncStorage:", err);
      return [];
    }
  }

  /** Prepends a newly placed order to the signed-in user's persisted history. */
  async addOrder(userId: number, input: NewOrderInput): Promise<Order> {
    const existing = await this.getOrders(userId);
    const newOrder: Order = {
      ...input,
      createdAt: new Date().toISOString(),
      status: "Processing",
    };

    const updated = [newOrder, ...existing];
    try {
      await AsyncStorage.setItem(
        getOrdersStorageKey(userId),
        JSON.stringify(updated)
      );
    } catch (err) {
      console.warn("Failed to save order to AsyncStorage:", err);
    }

    return newOrder;
  }
}

export const orderService = new OrderService();

