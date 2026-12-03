import React, { useCallback } from "react";
import { Alert, FlatList, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { CartCheckoutBar } from "@/components/cart/CartCheckoutBar";
import { CartItemCard } from "@/components/cart/CartItemCard";
import { EmptyCartState } from "@/components/cart/EmptyCartState";
import { OrderSummaryCard } from "@/components/cart/OrderSummaryCard";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { colors } from "@/theme/colors";
import { getShippingCost } from "@/types/checkout";

export default function CartScreen() {
  const router = useRouter();
  const { isAuthenticated, setPendingRedirect } = useAuth();
  const { items, totalItems, subtotal, updateQuantity, removeItem } = useCart();

  const handleRemoveItem = useCallback(
    (id: number, name: string) => {
      Alert.alert("Remove Item", `Remove ${name} from your cart?`, [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: () => removeItem(id),
        },
      ]);
    },
    [removeItem]
  );

  const handleCheckout = () => {
    if (!isAuthenticated) {
      setPendingRedirect("/checkout");
      router.push("/login" as never);
      return;
    }
    router.push("/checkout" as never);
  };

  const shippingCost = getShippingCost("standard", subtotal);
  const total = subtotal + shippingCost;

  if (items.length === 0) {
    return <EmptyCartState onStartShopping={() => router.push("/explore")} />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => `cart-item-${item.id}`}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.headerRow}>
            <Text style={styles.screenTitle}>Shopping Cart</Text>
            <Text style={styles.itemCountText}>
              {totalItems} {totalItems === 1 ? "item" : "items"}
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <CartItemCard
            item={item}
            onQuantityChange={updateQuantity}
            onRemove={handleRemoveItem}
          />
        )}
        ListFooterComponent={
          <OrderSummaryCard
            subtotal={subtotal}
            shippingCost={shippingCost}
            total={total}
          />
        }
      />

      <CartCheckoutBar total={total} onCheckout={handleCheckout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 100,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: colors.charcoal,
    letterSpacing: -0.4,
  },
  itemCountText: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.orange,
  },
});
