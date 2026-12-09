import { memo, useCallback } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { ProductCard } from "@/components/products/ProductCard";
import {
  ProductCardSkeleton,
  usePulseAnimation,
} from "@/components/products/ProductCardSkeleton";
import ErrorView from "@/components/common/ErrorView";
import type { Product } from "@/types/product";
import { colors } from "@/theme/colors";

interface FeaturedSectionProps {
  products: Product[];
  loading: boolean;
  error: string | null;
}

const FEATURED_CARD_WIDTH = 200;
const FEATURED_CARD_GAP = 12;

const featuredKeyExtractor = (item: Product) => `featured-${item.id}`;

const getFeaturedItemLayout = (
  _: ArrayLike<Product> | null | undefined,
  index: number
) => ({
  length: FEATURED_CARD_WIDTH,
  offset: (FEATURED_CARD_WIDTH + FEATURED_CARD_GAP) * index,
  index,
});

export default memo(function FeaturedSection({
  products,
  loading,
  error,
}: FeaturedSectionProps) {
  const pulseAnim = usePulseAnimation();
  const router = useRouter();

  const renderFeaturedItem = useCallback(
    ({ item }: { item: Product }) => (
      <View style={styles.cardWrapper}>
        <ProductCard {...item} />
      </View>
    ),
    []
  );

  if (loading && products.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Featured Products</Text>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
        >
          {[1, 2, 3, 4].map((id) => (
            <View key={id} style={styles.cardWrapper}>
              <ProductCardSkeleton pulseAnim={pulseAnim} />
            </View>
          ))}
        </ScrollView>
      </View>
    );
  }

  if (error && products.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Featured Products</Text>
        </View>
        <ErrorView message="Please try again later." />
      </View>
    );
  }

  if (products.length === 0) return null;

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Featured Products</Text>

        <Pressable
          onPress={() => router.push("/explore")}
          style={styles.viewAllButton}
          accessibilityRole="button"
          accessibilityLabel="View all products"
        >
          <Text style={styles.viewAllText}>View All</Text>
          <Ionicons name="chevron-forward" size={14} color={colors.orange} />
        </Pressable>
      </View>

      <FlatList
        data={products}
        keyExtractor={featuredKeyExtractor}
        horizontal
        showsHorizontalScrollIndicator={false}
        initialNumToRender={4}
        maxToRenderPerBatch={4}
        windowSize={3}
        getItemLayout={getFeaturedItemLayout}
        contentContainerStyle={styles.listContainer}
        renderItem={renderFeaturedItem}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: colors.white,
    paddingVertical: 24,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.charcoal,
    letterSpacing: -0.3,
  },
  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    paddingVertical: 4,
    paddingHorizontal: 6,
  },
  viewAllText: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.orange,
  },
  listContainer: {
    paddingHorizontal: 16,
    gap: 12,
  },
  cardWrapper: {
    width: 200,
  },
});
