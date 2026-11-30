import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import ErrorView from "@/components/common/ErrorView";
import QuantitySelector from "@/components/common/QuantitySelector";
import { useCart } from "@/context/CartContext";
import { productService } from "@/services/productService";
import { colors } from "@/theme/colors";
import type { Product } from "@/types/product";

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addItem } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(Boolean(id));
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(
    id ? null : "Product not found."
  );
  const [refreshKey, setRefreshKey] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();
    let isCurrent = true;

    async function fetchProduct() {
      try {
        const res = await productService.getProductById(id, {
          signal: controller.signal,
        });
        if (!isCurrent) return;

        if (res.success) {
          setProduct(res.data);
          setError(null);
        } else if (res.status !== 499) {
          setError(res.error || "Failed to load product details.");
        }
      } catch (err) {
        if (isCurrent && !(err instanceof Error && err.name === "AbortError")) {
          setError("Network error loading product details.");
        }
      } finally {
        if (isCurrent) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    }

    fetchProduct();

    return () => {
      isCurrent = false;
      controller.abort();
    };
  }, [id, refreshKey]);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setRefreshKey((prev) => prev + 1);
  }, []);

  const handleAddToCart = () => {
    if (!product) return;
    const total = product.price * quantity;
    addItem(
      {
        id: product.id,
        name: product.name,
        category: product.category,
        price: product.price,
        imageUrl: product.imageUrl,
      },
      quantity
    );
    Alert.alert(
      "Added to Cart",
      `${quantity} × ${product.name}\nTotal: ₹${total.toLocaleString("en-IN")}`,
      [{ text: "OK" }]
    );
    setQuantity(1);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          style={styles.backButton}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={22} color={colors.charcoal} />
        </Pressable>
        <Text style={styles.headerTitle}>Product Details</Text>
        <View style={styles.headerSpacer} />
      </View>

      {loading && !refreshing ? (
        <View style={styles.centerState}>
          <ActivityIndicator size="large" color={colors.orange} />
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={colors.orange}
              colors={[colors.orange]}
            />
          }
        >
          {error || !product ? (
            <ErrorView message={error ?? "Product not found."} />
          ) : (
            <>
              <View style={styles.imageCard}>
                <Image
                  source={{ uri: product.imageUrl }}
                  style={styles.productImage}
                  contentFit="contain"
                  transition={200}
                  cachePolicy="memory-disk"
                />
                <View style={styles.ratingBadge}>
                  <Ionicons name="star" size={12} color="#f59e0b" />
                  <Text style={styles.ratingText}>
                    {product.rating.toFixed(1)}
                  </Text>
                </View>
              </View>

              <View style={styles.infoSection}>
                <View style={styles.categoryPill}>
                  <Text style={styles.categoryText}>{product.category}</Text>
                </View>

                <Text style={styles.title}>{product.name}</Text>

                <Text style={styles.price}>
                  ₹{product.price.toLocaleString("en-IN")}
                </Text>

                {product.description ? (
                  <View style={styles.descriptionCard}>
                    <Text style={styles.descriptionHeading}>Description</Text>
                    <Text style={styles.descriptionText}>
                      {product.description}
                    </Text>
                  </View>
                ) : null}
              </View>
            </>
          )}
        </ScrollView>
      )}

      {product && !error ? (
        <View style={styles.bottomBar}>
          <QuantitySelector
            quantity={quantity}
            onChange={setQuantity}
            min={1}
            max={20}
          />

          <Pressable
            onPress={handleAddToCart}
            style={({ pressed }) => [
              styles.addButton,
              pressed && styles.addButtonPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel={`Add ${quantity} of ${product.name} to cart`}
          >
            <Ionicons name="cart-outline" size={17} color={colors.white} />
            <Text style={styles.addButtonText}>
              ADD · ₹{(product.price * quantity).toLocaleString("en-IN")}
            </Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: colors.charcoal,
  },
  headerSpacer: {
    width: 30,
  },
  centerState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  imageCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    height: 280,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    marginBottom: 16,
  },
  productImage: {
    width: "100%",
    height: "100%",
  },
  ratingBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: "800",
    color: colors.charcoal,
  },
  infoSection: {
    gap: 10,
  },
  categoryPill: {
    alignSelf: "flex-start",
    backgroundColor: colors.orangeLight,
    borderWidth: 1,
    borderColor: "rgba(255, 84, 5, 0.25)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: "800",
    color: colors.orange,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 20,
    fontWeight: "900",
    color: colors.charcoal,
    lineHeight: 26,
  },
  price: {
    fontSize: 22,
    fontWeight: "900",
    color: colors.orange,
  },
  descriptionCard: {
    backgroundColor: colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 14,
    marginTop: 4,
  },
  descriptionHeading: {
    fontSize: 13,
    fontWeight: "800",
    color: colors.charcoal,
    marginBottom: 6,
  },
  descriptionText: {
    fontSize: 13.5,
    color: colors.muted,
    lineHeight: 20,
  },
  bottomBar: {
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
    gap: 12,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  addButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.orange,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 24,
    gap: 8,
    elevation: 2,
    shadowColor: colors.orange,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  addButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  addButtonText: {
    fontSize: 13,
    fontWeight: "800",
    color: colors.white,
    letterSpacing: 0.5,
  },
});
