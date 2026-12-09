import { memo } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { colors } from "@/theme/colors";
import {
  ORDER_STATUS_FILTERS,
  type OrderFilterStatus,
} from "@/types/order";

interface OrderStatusFilterProps {
  selectedStatus: OrderFilterStatus;
  counts: Record<OrderFilterStatus, number>;
  onSelectStatus: (status: OrderFilterStatus) => void;
}

export const OrderStatusFilter = memo(function OrderStatusFilter({
  selectedStatus,
  counts,
  onSelectStatus,
}: OrderStatusFilterProps) {
  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {ORDER_STATUS_FILTERS.map((status) => {
          const isActive = status === selectedStatus;
          return (
            <Pressable
              key={status}
              onPress={() => onSelectStatus(status)}
              style={({ pressed }) => [
                styles.chip,
                isActive && styles.chipActive,
                pressed && styles.chipPressed,
              ]}
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={`Filter by ${status} orders (${counts[status]})`}
            >
              <Text
                style={[styles.chipLabel, isActive && styles.chipLabelActive]}
              >
                {status}
              </Text>
              <View
                style={[
                  styles.countPill,
                  isActive && styles.countPillActive,
                ]}
              >
                <Text
                  style={[
                    styles.countText,
                    isActive && styles.countTextActive,
                  ]}
                >
                  {counts[status]}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
});

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: "#f1f5f9",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  chipActive: {
    backgroundColor: colors.orange,
    borderColor: colors.orange,
  },
  chipPressed: {
    opacity: 0.85,
  },
  chipLabel: {
    fontSize: 12.5,
    fontWeight: "700",
    color: colors.charcoal,
  },
  chipLabelActive: {
    color: colors.white,
  },
  countPill: {
    minWidth: 20,
    height: 20,
    paddingHorizontal: 6,
    borderRadius: 10,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  countPillActive: {
    backgroundColor: "rgba(255, 255, 255, 0.24)",
  },
  countText: {
    fontSize: 11,
    fontWeight: "800",
    color: colors.charcoal,
  },
  countTextActive: {
    color: colors.white,
  },
});

