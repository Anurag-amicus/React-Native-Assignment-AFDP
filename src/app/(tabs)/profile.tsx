import { type ComponentProps, useCallback, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { ProfileAvatarPicker } from "@/components/profile/ProfileAvatarPicker";
import { useAuth } from "@/hooks/useAuth";
import { useCartActions } from "@/hooks/useCart";
import { orderService } from "@/services/orderService";
import { colors } from "@/theme/colors";

type IoniconsName = ComponentProps<typeof Ionicons>["name"];

interface MenuItem {
  icon: IoniconsName;
  label: string;
  subtitle?: string;
  badge?: string;
  action: () => void;
}

export default function ProfileScreen() {
  const router = useRouter();
  const { user, isAuthenticated, signOut, setPendingRedirect, updateAvatar } =
    useAuth();
  const { clearCart } = useCartActions();
  const [orderCount, setOrderCount] = useState<number | null>(null);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      const userId = user?.id;

      if (userId === undefined) {
        setOrderCount(null);
        return;
      }

      orderService.getOrders(userId).then((orders) => {
        if (active) {
          setOrderCount(orders.length);
        }
      });

      return () => {
        active = false;
      };
    }, [user?.id])
  );

  const handleSignInPress = () => {
    setPendingRedirect("/profile");
    router.push("/login");
  };

  const handleSignOut = () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: () => {
          signOut();
          clearCart();
        },
      },
    ]);
  };

  const accountItems: MenuItem[] = [
    {
      icon: "bag-handle-outline",
      label: "My Orders",
      subtitle: "Track, return & buy again",
      badge:
        isAuthenticated && orderCount !== null
          ? `${orderCount} ${orderCount === 1 ? "Order" : "Orders"}`
          : undefined,
      action: () => {
        if (!isAuthenticated) {
          setPendingRedirect("/orders");
          router.push("/login");
          return;
        }
        router.push("/orders");
      },
    },
    {
      icon: "location-outline",
      label: "Shipping Addresses",
      subtitle: "2 saved addresses",
      action: () => Alert.alert("Shipping Addresses", "Manage your delivery addresses."),
    },
    {
      icon: "card-outline",
      label: "Payment Methods",
      subtitle: "Visa ending in 4242",
      action: () => Alert.alert("Payment Methods", "Manage your credit cards and UPI."),
    },
  ];

  const preferenceItems: MenuItem[] = [
    {
      icon: "notifications-outline",
      label: "Notifications",
      subtitle: "Offers, order alerts & updates",
      action: () => Alert.alert("Notifications", "Notification settings toggled."),
    },
    {
      icon: "globe-outline",
      label: "Language & Currency",
      subtitle: "English · INR (₹)",
      action: () => Alert.alert("Region", "Current region: India (INR)."),
    },
  ];

  const supportItems: MenuItem[] = [
    {
      icon: "help-circle-outline",
      label: "Help Center & FAQ",
      subtitle: "Customer support & queries",
      action: () => Alert.alert("Help Center", "Connecting to customer support..."),
    },
    {
      icon: "shield-checkmark-outline",
      label: "Privacy Policy",
      action: () => Alert.alert("Privacy Policy", "Online Express Privacy & Terms."),
    },
  ];

  const renderSection = (title: string, items: MenuItem[]) => (
    <View style={styles.sectionCard}>
      <Text style={styles.sectionHeader}>{title}</Text>
      {items.map((item, index) => (
        <View key={item.label}>
          <Pressable
            style={({ pressed }) => [
              styles.menuItem,
              pressed && styles.menuItemPressed,
            ]}
            onPress={item.action}
            accessibilityRole="button"
            accessibilityLabel={item.label}
          >
            <View style={styles.itemIconCircle}>
              <Ionicons name={item.icon} size={18} color={colors.charcoal} />
            </View>

            <View style={styles.itemTextContainer}>
              <Text style={styles.itemLabel}>{item.label}</Text>
              {item.subtitle && (
                <Text style={styles.itemSubtitle}>{item.subtitle}</Text>
              )}
            </View>

            {item.badge && (
              <View style={styles.itemBadge}>
                <Text style={styles.itemBadgeText}>{item.badge}</Text>
              </View>
            )}

            <Ionicons name="chevron-forward" size={16} color={colors.muted} />
          </Pressable>
          {index < items.length - 1 && <View style={styles.itemDivider} />}
        </View>
      ))}
    </View>
  );

  const fullName = user ? `${user.firstName} ${user.lastName}`.trim() : "";
  const initials = user
    ? `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase()
    : "OE";

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {isAuthenticated && user ? (
        <>
          {/* 1. User Profile Header Card */}
          <View style={styles.profileHeaderCard}>
            <ProfileAvatarPicker
              imageUri={user.image}
              initials={initials}
              onChangeAvatar={updateAvatar}
            />

            <View style={styles.userInfo}>
              <View style={styles.nameRow}>
                <Text style={styles.userName}>{fullName}</Text>
                <View style={styles.memberBadge}>
                  <Ionicons name="star" size={10} color={colors.orange} />
                  <Text style={styles.memberBadgeText}>GOLD</Text>
                </View>
              </View>
              <Text style={styles.userEmail}>{user.email}</Text>
              <Text style={styles.userHandle}>@{user.username}</Text>
            </View>
          </View>

          {/* 2. Quick Metrics Row */}
          <View style={styles.statsRow}>
            <Pressable
              style={styles.statCard}
              onPress={() => router.push("/orders")}
              accessibilityRole="button"
              accessibilityLabel="View orders"
            >
              <Text style={styles.statNumber}>{orderCount ?? 0}</Text>
              <Text style={styles.statLabel}>Orders</Text>
            </Pressable>

            <Pressable
              style={styles.statCard}
              onPress={() => router.push("/explore")}
            >
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>Wishlist</Text>
            </Pressable>

            <Pressable
              style={styles.statCard}
              onPress={() =>
                Alert.alert("Coupons", "You have 3 active coupons available!")
              }
            >
              <Text style={styles.statNumber}>3</Text>
              <Text style={styles.statLabel}>Coupons</Text>
            </Pressable>
          </View>

          {/* 3. Account Menu */}
          {renderSection("MY ACCOUNT", accountItems)}
        </>
      ) : (
        <View style={styles.guestCard}>
          <View style={styles.guestIconCircle}>
            <Ionicons name="person-outline" size={32} color={colors.orange} />
          </View>
          <Text style={styles.guestTitle}>Sign in to Your Account</Text>
          <Text style={styles.guestSubtitle}>
            Sign in to view your profile, manage addresses, and complete checkout.
          </Text>
          <Pressable
            onPress={handleSignInPress}
            style={({ pressed }) => [
              styles.signInButton,
              pressed && styles.signInButtonPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Sign in"
          >
            <Ionicons name="log-in-outline" size={18} color={colors.white} />
            <Text style={styles.signInButtonText}>SIGN IN</Text>
          </Pressable>
        </View>
      )}

      {/* Preferences & Support Menus */}
      {renderSection("PREFERENCES", preferenceItems)}
      {renderSection("SUPPORT & LEGAL", supportItems)}

      {/* Sign Out Button */}
      {isAuthenticated ? (
        <Pressable
          style={({ pressed }) => [
            styles.signOutButton,
            pressed && styles.signOutButtonPressed,
          ]}
          onPress={handleSignOut}
          accessibilityRole="button"
          accessibilityLabel="Sign out"
        >
          <Ionicons name="log-out-outline" size={18} color="#ef4444" />
          <Text style={styles.signOutText}>Sign Out</Text>
        </Pressable>
      ) : null}

      <Text style={styles.versionText}>Online Express v2.0.0 • Native Mobile</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 36,
  },
  profileHeaderCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 16,
    marginBottom: 14,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  userInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 3,
  },
  userName: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.charcoal,
    letterSpacing: -0.3,
  },
  memberBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    backgroundColor: "#fff7ed",
    borderWidth: 1,
    borderColor: colors.orange,
    paddingHorizontal: 6,
    paddingVertical: 1.5,
    borderRadius: 10,
  },
  memberBadgeText: {
    fontSize: 9,
    fontWeight: "800",
    color: colors.orange,
    letterSpacing: 0.5,
  },
  userEmail: {
    fontSize: 12.5,
    color: colors.muted,
  },
  userHandle: {
    fontSize: 11.5,
    fontWeight: "600",
    color: colors.orange,
    marginTop: 2,
  },
  guestCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 20,
    alignItems: "center",
    marginBottom: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  guestIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.orangeLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  guestTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.charcoal,
    marginBottom: 6,
  },
  guestSubtitle: {
    fontSize: 13,
    color: colors.muted,
    textAlign: "center",
    lineHeight: 18,
    marginBottom: 16,
    maxWidth: 280,
  },
  signInButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.orange,
    paddingVertical: 11,
    paddingHorizontal: 26,
    borderRadius: 24,
    gap: 8,
    elevation: 2,
    shadowColor: colors.orange,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  signInButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  signInButtonText: {
    fontSize: 13,
    fontWeight: "800",
    color: colors.white,
    letterSpacing: 0.5,
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    paddingVertical: 12,
    alignItems: "center",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: "900",
    color: colors.charcoal,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.muted,
  },
  sectionCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 14,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
  },
  sectionHeader: {
    fontSize: 11,
    fontWeight: "800",
    color: colors.muted,
    letterSpacing: 0.8,
    marginBottom: 10,
    marginTop: 4,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  menuItemPressed: {
    opacity: 0.7,
  },
  itemIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#f1f5f9",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  itemTextContainer: {
    flex: 1,
  },
  itemLabel: {
    fontSize: 13.5,
    fontWeight: "700",
    color: colors.charcoal,
  },
  itemSubtitle: {
    fontSize: 11,
    color: colors.muted,
    marginTop: 1,
  },
  itemBadge: {
    backgroundColor: "#fff7ed",
    borderWidth: 1,
    borderColor: colors.orange,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    marginRight: 8,
  },
  itemBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.orange,
  },
  itemDivider: {
    height: 1,
    backgroundColor: "#f1f5f9",
  },
  signOutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fef2f2",
    borderWidth: 1,
    borderColor: "#fecaca",
    borderRadius: 14,
    paddingVertical: 12,
    gap: 6,
    marginTop: 6,
    marginBottom: 16,
  },
  signOutButtonPressed: {
    opacity: 0.85,
  },
  signOutText: {
    fontSize: 13,
    fontWeight: "800",
    color: "#ef4444",
  },
  versionText: {
    fontSize: 11,
    color: colors.muted,
    textAlign: "center",
    marginBottom: 12,
  },
});
