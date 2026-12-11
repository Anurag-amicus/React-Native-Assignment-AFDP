import { memo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import QuantitySelector from "@/components/common/QuantitySelector";
import type { CartItem } from "@/types/cart";
import { colors } from "@/theme/colors";
import { formatINR } from "@/utils/format";

interface CartItemCardProps {
  item: CartItem;
  onQuantityChange: (id: number, quantity: number) => void;
  onRemove: (id: number, name: string) => void;
}

export const CartItemCard = memo(function CartItemCard({
  item,
  onQuantityChange,
  onRemove,
}: CartItemCardProps) {
  return (
    <View style={styles.cartCard}>
      <View style={styles.thumbnailContainer}>
        <Image
          source={{ uri: item.imageUrl }}
          style={styles.thumbnail}
          contentFit="contain"
          transition={200}
          cachePolicy="memory-disk"
        />
      </View>

      <View style={styles.itemDetails}>
        <View style={styles.itemTopRow}>
          <View style={styles.titleColumn}>
            <Text style={styles.itemCategory}>{item.category}</Text>
            <Text style={styles.itemName} numberOfLines={1}>
              {item.name}
            </Text>
          </View>

          <Pressable
            onPress={() => onRemove(item.id, item.name)}
            hitSlop={8}
            style={styles.removeButton}
            accessibilityRole="button"
            accessibilityLabel={`Remove ${item.name}`}
          >
            <Ionicons name="trash-outline" size={18} color="#ef4444" />
          </Pressable>
        </View>

        <View style={styles.itemBottomRow}>
          <Text style={styles.itemPrice}>
            {formatINR(item.price * item.quantity)}
          </Text>

          <QuantitySelector
            quantity={item.quantity}
            onChange={(q) => onQuantityChange(item.id, q)}
            min={1}
            max={20}
            style={styles.stepper}
          />
        </View>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  cartCard: {
    flexDirection: "row",
    backgroundColor: colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  thumbnailContainer: {
    width: 80,
    height: 80,
    borderRadius: 10,
    backgroundColor: "#f1f5f9",
    alignItems: "center",
    justifyContent: "center",
    padding: 6,
    marginRight: 12,
  },
  thumbnail: {
    width: "100%",
    height: "100%",
  },
  itemDetails: {
    flex: 1,
    justifyContent: "space-between",
  },
  itemTopRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  titleColumn: {
    flex: 1,
    marginRight: 8,
  },
  itemCategory: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.muted,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  itemName: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.charcoal,
  },
  removeButton: {
    padding: 4,
  },
  itemBottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: "800",
    color: colors.charcoal,
  },
  stepper: {
    alignSelf: "auto",
    height: 28,
  },
});

