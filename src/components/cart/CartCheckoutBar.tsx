import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { colors } from "@/theme/colors";

interface CartCheckoutBarProps {
  total: number;
  onCheckout: () => void;
}

export function CartCheckoutBar({ total, onCheckout }: CartCheckoutBarProps) {
  return (
    <View style={styles.checkoutBar}>
      <View style={styles.checkoutPriceInfo}>
        <Text style={styles.checkoutTotalLabel}>TOTAL</Text>
        <Text style={styles.checkoutTotalValue}>
          ₹{total.toLocaleString("en-IN")}
        </Text>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.checkoutButton,
          pressed && styles.checkoutButtonPressed,
        ]}
        onPress={onCheckout}
        accessibilityRole="button"
        accessibilityLabel="Proceed to checkout"
      >
        <Text style={styles.checkoutButtonText}>PROCEED TO CHECKOUT</Text>
        <Ionicons name="arrow-forward" size={16} color={colors.white} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  checkoutBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  checkoutPriceInfo: {
    justifyContent: "center",
  },
  checkoutTotalLabel: {
    fontSize: 10,
    fontWeight: "800",
    color: colors.muted,
    letterSpacing: 0.8,
  },
  checkoutTotalValue: {
    fontSize: 19,
    fontWeight: "900",
    color: colors.charcoal,
  },
  checkoutButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.orange,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 24,
    gap: 6,
    elevation: 2,
    shadowColor: colors.orange,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  checkoutButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  checkoutButtonText: {
    fontSize: 12,
    fontWeight: "800",
    color: colors.white,
    letterSpacing: 0.5,
  },
});

