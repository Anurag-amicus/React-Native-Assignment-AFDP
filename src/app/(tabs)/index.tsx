import React, { useCallback, useRef, useState } from "react";
import { RefreshControl, ScrollView, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import HeroSection from "@/components/home/HeroSection";
import FeaturedSection from "@/components/home/FeaturedSection";
import CategorySection from "@/components/home/CategorySection";
import SearchBar from "@/components/layout/SearchBar";
import { colors } from "@/theme/colors";

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const pendingRefreshes = useRef(0);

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

  const handleRefresh = useCallback(() => {
    pendingRefreshes.current = 2;
    setRefreshing(true);
    setRefreshKey((prev) => prev + 1);
  }, []);

  const handleSectionComplete = useCallback(() => {
    if (pendingRefreshes.current <= 0) return;
    pendingRefreshes.current -= 1;
    if (pendingRefreshes.current === 0) {
      setRefreshing(false);
    }
  }, []);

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
          refreshKey={refreshKey}
          onRefreshComplete={handleSectionComplete}
        />

        {/* 3. Featured Products Horizontal Strip */}
        <FeaturedSection
          refreshKey={refreshKey}
          onRefreshComplete={handleSectionComplete}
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

