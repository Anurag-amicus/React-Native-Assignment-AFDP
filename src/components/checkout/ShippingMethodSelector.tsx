import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import {
  SHIPPING_METHODS,
  type ShippingMethodId,
  getShippingCost,
} from "@/types/checkout";
import { colors } from "@/theme/colors";

interface ShippingMethodSelectorProps {
  selectedMethod: ShippingMethodId;
  subtotal: number;
  onSelect: (methodId: ShippingMethodId) => void;
  error?: string;
}

export function ShippingMethodSelector({
  selectedMethod,
  subtotal,
  onSelect,
  error,
}: ShippingMethodSelectorProps) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel="Shipping method">
      {SHIPPING_METHODS.map((option) => {
        const isSelected = selectedMethod === option.id;
        const cost = getShippingCost(option.id, subtotal);

        return (
          <Pressable
            key={option.id}
            onPress={() => onSelect(option.id)}
            style={({ pressed }) => [
              styles.optionCard,
              isSelected && styles.optionCardSelected,
              pressed && styles.optionCardPressed,
            ]}
            accessibilityRole="radio"
            accessibilityState={{ checked: isSelected }}
            accessibilityLabel={`${option.label}, ${option.eta}, ${
              cost === 0 ? "Free" : `₹${cost}`
            }`}
          >
            <View style={styles.leftSection}>
              <View
                style={[
                  styles.radioOuter,
                  isSelected && styles.radioOuterSelected,
                ]}
              >
                {isSelected && <View style={styles.radioInner} />}
              </View>

              <View style={styles.textColumn}>
                <Text style={styles.optionLabel}>{option.label}</Text>
                <Text style={styles.optionEta}>{option.eta}</Text>
                <Text style={styles.optionDesc}>{option.description}</Text>
              </View>
            </View>

            <View
              style={[
                styles.priceBadge,
                cost === 0 && styles.priceBadgeFree,
              ]}
            >
              <Text
                style={[
                  styles.priceText,
                  cost === 0 && styles.priceTextFree,
                ]}
              >
                {cost === 0 ? "FREE" : `₹${cost}`}
              </Text>
            </View>
          </Pressable>
        );
      })}

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  optionCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#f8fafc",
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 13,
    marginBottom: 10,
  },
  optionCardSelected: {
    backgroundColor: colors.orangeLight,
    borderColor: colors.orange,
  },
  optionCardPressed: {
    opacity: 0.9,
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 10,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.subtle,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    backgroundColor: colors.white,
  },
  radioOuterSelected: {
    borderColor: colors.orange,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.orange,
  },
  textColumn: {
    flex: 1,
  },
  optionLabel: {
    fontSize: 14,
    fontWeight: "800",
    color: colors.charcoal,
  },
  optionEta: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.orangeDark,
    marginTop: 1,
  },
  optionDesc: {
    fontSize: 11.5,
    color: colors.muted,
    marginTop: 2,
  },
  priceBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  priceBadgeFree: {
    backgroundColor: "#dcfce7",
    borderColor: "#86efac",
  },
  priceText: {
    fontSize: 12.5,
    fontWeight: "800",
    color: colors.charcoal,
  },
  priceTextFree: {
    color: "#15803d",
  },
  errorText: {
    fontSize: 11.5,
    fontWeight: "600",
    color: "#ef4444",
    marginTop: 4,
  },
});

