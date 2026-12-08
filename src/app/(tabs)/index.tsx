import { useCallback, useState } from "react";
import { RefreshControl, ScrollView, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import HeroSection from "@/components/home/HeroSection";
import FeaturedSection from "@/components/home/FeaturedSection";
import CategorySection from "@/components/home/CategorySection";
import SearchBar from "@/components/layout/SearchBar";
import { useFetch } from "@/hooks/useFetch";
import { productService } from "@/services/productService";
import type { Product } from "@/types/product";
import { colors } from "@/theme/colors";

const EMPTY_CATEGORIES: string[] = [];
const EMPTY_PRODUCTS: Product[] = [];

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const {
    data: categoriesData,
    loading: categoriesLoading,
    refreshing: categoriesRefreshing,
    error: categoriesError,
    refetch: refetchCategories,
  } = useFetch<string[]>((signal) => productService.getCategories({ signal }));

  const {
    data: productsData,
    loading: productsLoading,
    refreshing: productsRefreshing,
    error: productsError,
    refetch: refetchProducts,
  } = useFetch<{ products: Product[]; totalRecords: number }>((signal) =>
    productService.getProducts({ signal, limit: 8 })
  );

  const categories = categoriesData ?? EMPTY_CATEGORIES;
  const featuredProducts = productsData?.products ?? EMPTY_PRODUCTS;

  const refreshing = categoriesRefreshing || productsRefreshing;

  const handleRefresh = useCallback(() => {
    refetchCategories();
    refetchProducts();
  }, [refetchCategories, refetchProducts]);

  const handleSearchSubmit = useCallback(() => {
    const trimmed = searchQuery.trim();
    if (trimmed) {
      router.push({
        pathname: "/explore",
        params: { search: trimmed },
      });
    } else {
      router.push("/explore");
    }
  }, [router, searchQuery]);

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        overScrollMode="never"
        contentInsetAdjustmentBehavior="never"
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.orange}
            colors={[colors.orange]}
          />
        }
      >
        {/* 0. Search Bar */}
        <View style={styles.searchWrapper}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearchSubmit}
            placeholder="Search products, categories..."
          />
        </View>

        {/* 1. Hero Promo Card */}
        <HeroSection />

        {/* 2. Shop by Category Visual Cards */}
        <CategorySection
          categories={categories}
          loading={categoriesLoading}
          error={categoriesError}
        />

        {/* 3. Featured Products Horizontal Strip */}
        <FeaturedSection
          products={featuredProducts}
          loading={productsLoading}
          error={productsError}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 24,
  },
  searchWrapper: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
});
