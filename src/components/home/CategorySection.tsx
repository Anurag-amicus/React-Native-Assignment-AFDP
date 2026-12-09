import { type ComponentProps, memo, useCallback, useMemo } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import Card from "@/components/common/Card";
import ErrorView from "@/components/common/ErrorView";
import { colors } from "@/theme/colors";

type IoniconsName = ComponentProps<typeof Ionicons>["name"];

interface CategoryMeta {
  icon: IoniconsName;
  imageUrl: string;
  subtitle: string;
}

const CATEGORY_META_BY_NAME: Record<string, CategoryMeta> = {
  beauty: {
    icon: "sparkles-outline",
    imageUrl:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&q=80",
    subtitle: "Skincare & Makeup",
  },
  fragrances: {
    icon: "flower-outline",
    imageUrl:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&q=80",
    subtitle: "Signature Scents",
  },
  furniture: {
    icon: "bed-outline",
    imageUrl:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80",
    subtitle: "Living & Decor",
  },
  groceries: {
    icon: "basket-outline",
    imageUrl:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&q=80",
    subtitle: "Daily Essentials",
  },
  "home-decoration": {
    icon: "home-outline",
    imageUrl:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=500&q=80",
    subtitle: "Home Styling",
  },
  "kitchen-accessories": {
    icon: "restaurant-outline",
    imageUrl:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=500&q=80",
    subtitle: "Cookware & Tools",
  },
  laptops: {
    icon: "laptop-outline",
    imageUrl:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80",
    subtitle: "Work & Gaming",
  },
  "mens-shirts": {
    icon: "shirt-outline",
    imageUrl:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&q=80",
    subtitle: "Men's Apparel",
  },
  smartphones: {
    icon: "phone-portrait-outline",
    imageUrl:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80",
    subtitle: "Mobile & Tech",
  },
  "womens-dresses": {
    icon: "woman-outline",
    imageUrl:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500&q=80",
    subtitle: "Women's Fashion",
  },
  "womens-jewellery": {
    icon: "diamond-outline",
    imageUrl:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&q=80",
    subtitle: "Fine Jewels",
  },
};

function formatCategoryLabel(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

const DEFAULT_META: CategoryMeta = {
  icon: "pricetag-outline",
  imageUrl:
    "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=500&q=80",
  subtitle: "Explore Items",
};

interface CategorySectionProps {
  categories: string[];
  loading: boolean;
  error: string | null;
}

const CATEGORY_CARD_WIDTH = 136;
const CATEGORY_CARD_GAP = 12;

const categoryKeyExtractor = (item: string) => `cat-${item}`;

const getCategoryItemLayout = (
  _: ArrayLike<string> | null | undefined,
  index: number
) => ({
  length: CATEGORY_CARD_WIDTH,
  offset: (CATEGORY_CARD_WIDTH + CATEGORY_CARD_GAP) * index,
  index,
});

interface CategoryCardProps {
  category: string;
  onPress: (category: string) => void;
}

const CategoryCard = memo(function CategoryCard({
  category,
  onPress,
}: CategoryCardProps) {
  const meta = CATEGORY_META_BY_NAME[category.toLowerCase()] ?? DEFAULT_META;

  return (
    <Pressable
      onPress={() => onPress(category)}
      style={({ pressed }) => [
        styles.categoryPressable,
        pressed && styles.categoryCardPressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Shop ${category} category`}
    >
      <Card variant="elevated" style={styles.categoryCard}>
        <Image
          source={{ uri: meta.imageUrl }}
          style={styles.cardImage}
          contentFit="cover"
          transition={200}
          cachePolicy="memory-disk"
        />

        <LinearGradient
          colors={[
            "rgba(15, 23, 42, 0.15)",
            "rgba(15, 23, 42, 0.45)",
            "rgba(15, 23, 42, 0.85)",
          ]}
          locations={[0, 0.5, 1]}
          style={styles.scrimGradient}
        />

        <View style={styles.iconCircle}>
          <Ionicons name={meta.icon} size={16} color={colors.orange} />
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.categoryName} numberOfLines={1}>
            {formatCategoryLabel(category)}
          </Text>
          <Text style={styles.categorySubtitle} numberOfLines={1}>
            {meta.subtitle}
          </Text>
        </View>
      </Card>
    </Pressable>
  );
});

export default memo(function CategorySection({
  categories,
  loading,
  error,
}: CategorySectionProps) {
  const router = useRouter();

  const displayedCategories = useMemo(
    () => categories.slice(0, 8),
    [categories]
  );

  const handleCategoryPress = useCallback(
    (category: string) => {
      router.push({
        pathname: "/explore",
        params: { category },
      });
    },
    [router]
  );

  const renderCategoryItem = useCallback(
    ({ item }: { item: string }) => (
      <CategoryCard category={item} onPress={handleCategoryPress} />
    ),
    [handleCategoryPress]
  );

  if (loading && categories.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.title}>Shop by Category</Text>
            <Text style={styles.subtitle}>Curated collections designed for you</Text>
          </View>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
        >
          {[1, 2, 3, 4].map((id) => (
            <View key={id} style={[styles.categoryCard, styles.skeletonCard]} />
          ))}
        </ScrollView>
      </View>
    );
  }

  if (error && categories.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Shop by Category</Text>
        </View>
        <ErrorView message="Please try again later." />
      </View>
    );
  }

  if (categories.length === 0) return null;

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Shop by Category</Text>
          <Text style={styles.subtitle}>Curated collections designed for you</Text>
        </View>

        <Pressable
          onPress={() => router.push("/explore")}
          style={styles.viewAllButton}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="View all categories"
        >
          <Text style={styles.viewAllText}>See All</Text>
          <Ionicons name="chevron-forward" size={14} color={colors.orange} />
        </Pressable>
      </View>

      <FlatList
        data={displayedCategories}
        keyExtractor={categoryKeyExtractor}
        horizontal
        showsHorizontalScrollIndicator={false}
        initialNumToRender={4}
        maxToRenderPerBatch={4}
        windowSize={3}
        getItemLayout={getCategoryItemLayout}
        contentContainerStyle={styles.listContainer}
        renderItem={renderCategoryItem}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: colors.white,
    paddingVertical: 18,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  title: {
    fontSize: 19,
    fontWeight: "800",
    color: colors.charcoal,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: "500",
    color: colors.muted,
    marginTop: 2,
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
  categoryPressable: {
    borderRadius: 16,
  },
  categoryCard: {
    width: 136,
    height: 168,
    paddingHorizontal: 0,
    paddingTop: 0,
    paddingBottom: 0,
    borderRadius: 16,
    overflow: "hidden",
    position: "relative",
    backgroundColor: "#1e293b",
    borderColor: "#e2e8f0",
    shadowRadius: 6,
  },
  skeletonCard: {
    backgroundColor: colors.surface,
  },
  categoryCardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  cardImage: {
    ...StyleSheet.absoluteFill,
    width: "100%",
    height: "100%",
  },
  scrimGradient: {
    ...StyleSheet.absoluteFill,
    width: "100%",
    height: "100%",
  },
  iconCircle: {
    position: "absolute",
    top: 10,
    left: 10,
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "rgba(255, 255, 255, 0.92)",
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
  },
  textContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: "800",
    color: colors.white,
    letterSpacing: -0.2,
    lineHeight: 18,
  },
  categorySubtitle: {
    fontSize: 10.5,
    fontWeight: "500",
    color: "#cbd5e1",
    marginTop: 2,
  },
});
