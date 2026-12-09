import { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
} from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import ScreenHeader from "@/components/layout/ScreenHeader";
import { EmptyOrdersState } from "@/components/orders/EmptyOrdersState";
import { OrderCard } from "@/components/orders/OrderCard";
import { OrderStatusFilter } from "@/components/orders/OrderStatusFilter";
import { useAuth } from "@/hooks/useAuth";
import { useCartActions } from "@/hooks/useCart";
import { orderService } from "@/services/orderService";
import { colors } from "@/theme/colors";
import {
  ORDER_STATUS_FILTERS,
  type Order,
  type OrderFilterStatus,
} from "@/types/order";

const orderKeyExtractor = (item: Order) => item.id;

export default function OrdersScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { addItem } = useCartActions();

  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedStatus, setSelectedStatus] =
    useState<OrderFilterStatus>("All");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadOrders = useCallback(
    async (isRefresh = false) => {
      const userId = user?.id;
      if (userId === undefined) {
        setOrders([]);
        setLoading(false);
        setRefreshing(false);
        return;
      }

      if (isRefresh) {
        setRefreshing(true);
      }
      const data = await orderService.getOrders(userId);
      setOrders(data);
      setLoading(false);
      setRefreshing(false);
    },
    [user?.id]
  );

  useFocusEffect(
    useCallback(() => {
      void loadOrders(false);
    }, [loadOrders])
  );

  const statusCounts = useMemo(() => {
    const counts = ORDER_STATUS_FILTERS.reduce(
      (acc, filter) => {
        acc[filter] = 0;
        return acc;
      },
      {} as Record<OrderFilterStatus, number>
    );

    counts.All = orders.length;
    for (const order of orders) {
      counts[order.status] = (counts[order.status] ?? 0) + 1;
    }
    return counts;
  }, [orders]);

  const filteredOrders = useMemo(() => {
    if (selectedStatus === "All") {
      return orders;
    }
    return orders.filter((order) => order.status === selectedStatus);
  }, [orders, selectedStatus]);

  const handleReorder = useCallback(
    (order: Order) => {
      for (const item of order.items) {
        addItem(
          {
            id: item.id,
            name: item.name,
            category: item.category,
            price: item.price,
            imageUrl: item.imageUrl,
          },
          item.quantity
        );
      }
      router.push("/cart");
    },
    [addItem, router]
  );

  const renderOrderItem = useCallback(
    ({ item }: { item: Order }) => (
      <OrderCard order={item} onReorder={handleReorder} />
    ),
    [handleReorder]
  );

  const handleResetFilter = useCallback(() => {
    setSelectedStatus("All");
  }, []);

  const handleStartShopping = useCallback(() => {
    router.push("/explore");
  }, [router]);

  return (
    <View style={styles.container}>
      <ScreenHeader title="My Orders" />

      <OrderStatusFilter
        selectedStatus={selectedStatus}
        counts={statusCounts}
        onSelectStatus={setSelectedStatus}
      />

      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color={colors.orange} />
        </View>
      ) : (
        <FlatList
          data={filteredOrders}
          keyExtractor={orderKeyExtractor}
          renderItem={renderOrderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.listContent,
            filteredOrders.length === 0 && styles.emptyListContent,
          ]}
          initialNumToRender={5}
          maxToRenderPerBatch={5}
          windowSize={5}
          removeClippedSubviews
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => loadOrders(true)}
              colors={[colors.orange]}
              tintColor={colors.orange}
            />
          }
          ListEmptyComponent={
            <EmptyOrdersState
              activeFilter={selectedStatus}
              onResetFilter={handleResetFilter}
              onStartShopping={handleStartShopping}
            />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  loaderContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  emptyListContent: {
    flexGrow: 1,
  },
});
