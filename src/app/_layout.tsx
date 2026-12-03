import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { Stack, useRouter } from "expo-router";
import TopAppBar from "@/components/layout/TopAppBar";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { useAuth } from "@/hooks/useAuth";
import { colors } from "@/theme/colors";

function RootNavigator() {
  const router = useRouter();
  const { isAuthenticated, pendingRedirect, setPendingRedirect } = useAuth();

  useEffect(() => {
    if (isAuthenticated && pendingRedirect) {
      const target = pendingRedirect;
      setPendingRedirect(null);
      router.push(target as never);
    }
  }, [isAuthenticated, pendingRedirect, setPendingRedirect, router]);

  return (
    <View style={styles.container}>
      <TopAppBar />
      <View style={styles.content}>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.white },
          }}
        >
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="product/[id]" />
          <Stack.Screen name="welcome" />

          <Stack.Protected guard={!isAuthenticated}>
            <Stack.Screen name="login" />
          </Stack.Protected>

          <Stack.Protected guard={isAuthenticated}>
            <Stack.Screen name="checkout" />
          </Stack.Protected>
        </Stack>
      </View>
    </View>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <CartProvider>
        <RootNavigator />
      </CartProvider>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    flex: 1,
  },
});
