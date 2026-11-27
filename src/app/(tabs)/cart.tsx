import React from "react";
import { Alert, FlatList, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { CartCheckoutBar } from "@/components/cart/CartCheckoutBar";
import { CartItemCard } from "@/components/cart/CartItemCard";
import { EmptyCartState } from "@/components/cart/EmptyCartState";
import { OrderSummaryCard } from "@/components/cart/OrderSummaryCard";
import { useCart } from "@/context/CartContext";
import { colors } from "@/theme/colors";

export default function CartScreen() {
  const router = useRouter();
  const { items, totalItems, subtotal, updateQuantity, removeItem } = useCart();

  const handleRemoveItem = (id: number, name: string) => {
    Alert.alert("Remove Item", `Remove ${name} from your cart?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Remove",
        style: "destructive",
        onPress: () => removeItem(id),
      },
    ]);
  };

  const handleCheckout = () => {
    router.push("/checkout" as never);
  };

  const shippingCost = subtotal > 4000 || subtotal === 0 ? 0 : 99;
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
            <Text style={styles.itemCountText}>{totalItems} items</Text>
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
