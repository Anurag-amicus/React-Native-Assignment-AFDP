import { memo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { colors } from "@/theme/colors";
import { ORDER_STATUS_META, type Order } from "@/types/order";

interface OrderCardProps {
  order: Order;
  onReorder: (order: Order) => void;
}

function formatOrderDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export const OrderCard = memo(function OrderCard({
  order,
  onReorder,
}: OrderCardProps) {
  const statusMeta = ORDER_STATUS_META[order.status];
  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.headerLeft}>
          <Text style={styles.orderId}>#{order.id}</Text>
          <Text style={styles.orderMeta}>
            {formatOrderDate(order.createdAt)} · {order.shippingLabel}
          </Text>
        </View>

        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor: statusMeta.bgColor,
              borderColor: statusMeta.borderColor,
            },
          ]}
        >
          <Ionicons
            name={statusMeta.icon}
            size={13}
            color={statusMeta.textColor}
          />
          <Text style={[styles.statusText, { color: statusMeta.textColor }]}>
            {statusMeta.label}
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.itemsList}>
        {order.items.map((item) => (
          <View key={`${order.id}-${item.id}`} style={styles.itemRow}>
            <View style={styles.thumbBox}>
              <Image
                source={{ uri: item.imageUrl }}
                style={styles.thumbImage}
                contentFit="contain"
                cachePolicy="memory-disk"
              />
            </View>

            <View style={styles.itemDetails}>
              <Text style={styles.itemName} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.itemSubtext} numberOfLines={1}>
                {item.category} · Qty {item.quantity}
              </Text>
            </View>

            <Text style={styles.itemPrice}>
              ₹{(item.price * item.quantity).toLocaleString("en-IN")}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.addressRow}>
        <Ionicons name="location-outline" size={14} color={colors.muted} />
        <Text style={styles.addressText} numberOfLines={1}>
          {order.addressSummary}
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.footerRow}>
        <View>
          <Text style={styles.totalLabel}>
            TOTAL ({itemCount} {itemCount === 1 ? "item" : "items"})
          </Text>
          <Text style={styles.totalValue}>
            ₹{order.total.toLocaleString("en-IN")}
          </Text>
        </View>

        <Pressable
          onPress={() => onReorder(order)}
          style={({ pressed }) => [
            styles.reorderButton,
            pressed && styles.reorderButtonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel={`Reorder items from ${order.id}`}
        >
          <Ionicons name="refresh" size={15} color={colors.white} />
          <Text style={styles.reorderButtonText}>REORDER</Text>
        </Pressable>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 14,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 10,
  },
  headerLeft: {
    flex: 1,
  },
  orderId: {
    fontSize: 14.5,
    fontWeight: "800",
    color: colors.charcoal,
  },
  orderMeta: {
    fontSize: 11.5,
    color: colors.muted,
    marginTop: 2,
    fontWeight: "500",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  statusText: {
    fontSize: 11.5,
    fontWeight: "700",
  },
  divider: {
    height: 1,
    backgroundColor: "#f1f5f9",
    marginVertical: 11,
  },
  itemsList: {
    gap: 10,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  thumbBox: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 4,
    marginRight: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  thumbImage: {
    width: "100%",
    height: "100%",
  },
  itemDetails: {
    flex: 1,
    marginRight: 8,
  },
  itemName: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.charcoal,
  },
  itemSubtext: {
    fontSize: 11.5,
    color: colors.muted,
    marginTop: 2,
  },
  itemPrice: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.charcoal,
  },
  addressRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 10,
  },
  addressText: {
    flex: 1,
    fontSize: 11.5,
    color: colors.muted,
  },
  footerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  totalLabel: {
    fontSize: 10.5,
    fontWeight: "700",
    color: colors.muted,
    letterSpacing: 0.4,
  },
  totalValue: {
    fontSize: 16,
    fontWeight: "800",
    color: colors.charcoal,
    marginTop: 1,
  },
  reorderButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.orange,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
  },
  reorderButtonPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.98 }],
  },
  reorderButtonText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
});

