import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "@/theme/colors";

interface OrderSummaryCardProps {
  subtotal: number;
  shippingCost: number;
  total: number;
  title?: string;
}

export function OrderSummaryCard({
  subtotal,
  shippingCost,
  total,
  title = "Order Summary",
}: OrderSummaryCardProps) {
  return (
    <View style={styles.orderSummaryCard}>
      <Text style={styles.summaryTitle}>{title}</Text>

      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Subtotal</Text>
        <Text style={styles.summaryValue}>
          ₹{subtotal.toLocaleString("en-IN")}
        </Text>
      </View>

      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Delivery</Text>
        <Text style={styles.summaryValue}>
          {shippingCost === 0 ? "FREE" : `₹${shippingCost.toLocaleString("en-IN")}`}
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total Amount</Text>
        <Text style={styles.totalValue}>₹{total.toLocaleString("en-IN")}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  orderSummaryCard: {
    backgroundColor: colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 16,
    marginTop: 8,
    marginBottom: 24,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  summaryTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: colors.charcoal,
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 13,
    color: colors.muted,
  },
  summaryValue: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.charcoal,
  },
  divider: {
    height: 1,
    backgroundColor: "#f1f5f9",
    marginVertical: 10,
  },
  totalRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 4,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: "800",
    color: colors.charcoal,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: "900",
    color: colors.orange,
  },
});

