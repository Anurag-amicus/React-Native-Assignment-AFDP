import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { colors } from "@/theme/colors";
import type { OrderFilterStatus } from "@/types/order";

interface EmptyOrdersStateProps {
  activeFilter: OrderFilterStatus;
  onResetFilter: () => void;
  onStartShopping: () => void;
}

export function EmptyOrdersState({
  activeFilter,
  onResetFilter,
  onStartShopping,
}: EmptyOrdersStateProps) {
  const isFiltered = activeFilter !== "All";

  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <Ionicons
          name={isFiltered ? "filter-outline" : "receipt-outline"}
          size={44}
          color={colors.orange}
        />
      </View>

      <Text style={styles.title}>
        {isFiltered ? `No ${activeFilter} Orders` : "No Orders Yet"}
      </Text>

      <Text style={styles.subtitle}>
        {isFiltered
          ? `You don't have any orders currently marked as "${activeFilter}".`
          : "Once you complete a checkout, your order history and tracking will appear here."}
      </Text>

      <Pressable
        onPress={isFiltered ? onResetFilter : onStartShopping}
        style={({ pressed }) => [
          styles.ctaButton,
          pressed && styles.ctaButtonPressed,
        ]}
        accessibilityRole="button"
        accessibilityLabel={isFiltered ? "Show All Orders" : "Start Shopping"}
      >
        <Text style={styles.ctaButtonText}>
          {isFiltered ? "SHOW ALL ORDERS" : "START SHOPPING"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    paddingVertical: 56,
  },
  iconCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: "#fff7ed",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 19,
    fontWeight: "800",
    color: colors.charcoal,
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 13.5,
    color: colors.muted,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 22,
  },
  ctaButton: {
    backgroundColor: colors.orange,
    paddingHorizontal: 26,
    paddingVertical: 12,
    borderRadius: 24,
  },
  ctaButtonPressed: {
    opacity: 0.88,
  },
  ctaButtonText: {
    color: colors.white,
    fontSize: 12.5,
    fontWeight: "800",
    letterSpacing: 0.6,
  },
});

