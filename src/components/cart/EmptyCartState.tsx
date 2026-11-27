import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { colors } from "@/theme/colors";

interface EmptyCartStateProps {
  onStartShopping: () => void;
}

export function EmptyCartState({ onStartShopping }: EmptyCartStateProps) {
  return (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyIconCircle}>
        <Ionicons name="cart-outline" size={48} color={colors.orange} />
      </View>

      <Text style={styles.emptyTitle}>Your Cart is Empty</Text>
      <Text style={styles.emptySubtitle}>
        Looks like you haven&apos;t added anything to your cart yet. Explore our
        products and discover great deals!
      </Text>

      <Pressable
        style={styles.browseButton}
        onPress={onStartShopping}
        accessibilityRole="button"
        accessibilityLabel="Start Shopping"
      >
        <Text style={styles.browseButtonText}>START SHOPPING</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    backgroundColor: colors.white,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  emptyIconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: colors.orangeLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: colors.charcoal,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 13.5,
    color: colors.muted,
    textAlign: "center",
    lineHeight: 20,
    maxWidth: 320,
    marginBottom: 24,
  },
  browseButton: {
    backgroundColor: colors.orange,
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 24,
    elevation: 2,
    shadowColor: colors.orange,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  browseButtonText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 0.6,
  },
});

