import { useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { type ErrorBoundaryProps, Stack, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ErrorView from "@/components/common/ErrorView";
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

export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  return (
    <View style={styles.errorContainer}>
      <StatusBar style="dark" />
      <ErrorView message="An unexpected error occurred. Tap below to reload the app." />

      {__DEV__ && error?.message ? (
        <View style={styles.errorDebugBox}>
          <Text style={styles.errorDebugText} numberOfLines={4}>
            {error.message}
          </Text>
        </View>
      ) : null}

      <Pressable
        onPress={() => void retry()}
        style={({ pressed }) => [
          styles.retryButton,
          pressed && styles.retryButtonPressed,
        ]}
        accessibilityRole="button"
        accessibilityLabel="Try again"
      >
        <Text style={styles.retryButtonText}>TRY AGAIN</Text>
      </Pressable>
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
  errorContainer: {
    flex: 1,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  errorDebugBox: {
    width: "100%",
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 10,
    padding: 12,
    marginBottom: 20,
  },
  errorDebugText: {
    fontSize: 12,
    color: "#b91c1c",
    textAlign: "center",
  },
  retryButton: {
    backgroundColor: colors.orange,
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 24,
  },
  retryButtonPressed: {
    opacity: 0.88,
  },
  retryButtonText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 0.6,
  },
});
