import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { Stack, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { useAuth } from "@/hooks/useAuth";
import { colors } from "@/theme/colors";

function RootNavigator() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { isAuthenticated, pendingRedirect, setPendingRedirect } = useAuth();

  useEffect(() => {
    if (isAuthenticated && pendingRedirect) {
      const target = pendingRedirect;
      setPendingRedirect(null);
      router.navigate(target);
    }
  }, [isAuthenticated, pendingRedirect, setPendingRedirect, router]);

  return (
    <View style={styles.container}>
      <View style={[styles.safeAreaBar, { height: insets.top }]} />
      <StatusBar style="light" />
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
            <Stack.Screen name="orders" />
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
  safeAreaBar: {
    width: "100%",
    backgroundColor: colors.orange,
  },
  content: {
    flex: 1,
  },
});
