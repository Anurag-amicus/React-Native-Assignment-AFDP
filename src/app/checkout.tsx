import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { OrderSummaryCard } from "@/components/cart/OrderSummaryCard";
import { FormField } from "@/components/checkout/FormField";
import { ShippingMethodSelector } from "@/components/checkout/ShippingMethodSelector";
import ScreenHeader from "@/components/layout/ScreenHeader";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { orderService } from "@/services/orderService";
import { colors } from "@/theme/colors";
import {
  SHIPPING_METHODS,
  type ShippingFormErrors,
  type ShippingFormValues,
  type ShippingMethodId,
  getShippingCost,
} from "@/types/checkout";
import {
  validateShippingField,
  validateShippingForm,
} from "@/utils/checkoutValidation";
import { formatINR } from "@/utils/format";

const INITIAL_VALUES: ShippingFormValues = {
  fullName: "",
  email: "",
  phone: "",
  addressLine1: "",
  city: "",
  state: "",
  postalCode: "",
  shippingMethod: "standard",
};

interface OrderConfirmation {
  orderId: string;
  recipientName: string;
  addressSummary: string;
  shippingLabel: string;
  totalPaid: number;
}

export default function CheckoutScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { items, subtotal, clearCart } = useCart();

  const [values, setValues] = useState<ShippingFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ShippingFormErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof ShippingFormValues, boolean>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(
    null
  );

  const shippingCost = getShippingCost(values.shippingMethod, subtotal);
  const total = subtotal + shippingCost;

  const handleFieldChange = <K extends keyof ShippingFormValues>(
    field: K,
    value: ShippingFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const fieldError = validateShippingField(field, value);
      setErrors((prev) => ({ ...prev, [field]: fieldError }));
    }
  };

  const handleFieldBlur = <K extends keyof ShippingFormValues>(field: K) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldError = validateShippingField(field, values[field]);
    setErrors((prev) => ({ ...prev, [field]: fieldError }));
  };

  const handleSelectShipping = (methodId: ShippingMethodId) => {
    handleFieldChange("shippingMethod", methodId);
  };

  const handleSubmit = () => {
    const allTouched: Partial<Record<keyof ShippingFormValues, boolean>> = {
      fullName: true,
      email: true,
      phone: true,
      addressLine1: true,
      city: true,
      state: true,
      postalCode: true,
      shippingMethod: true,
    };
    setTouched(allTouched);

    const validation = validateShippingForm(values);
    setErrors(validation.errors);
    if (!validation.isValid) {
      return;
    }

    const orderItems = items.map((item) => ({ ...item }));
    const orderSubtotal = subtotal;
    const orderShippingCost = shippingCost;
    const orderTotal = total;
    const selectedOption = SHIPPING_METHODS.find(
      (m) => m.id === values.shippingMethod
    );
    const shippingLabel = selectedOption?.label ?? "Standard Delivery";
    const recipientName = values.fullName.trim();
    const addressSummary = `${values.addressLine1.trim()}, ${values.city.trim()}, ${values.state.trim()} - ${values.postalCode.trim()}`;

    setIsSubmitting(true);
    setTimeout(async () => {
      const orderId = `AFDP-${Math.floor(100000 + Math.random() * 900000)}`;

      if (user?.id !== undefined) {
        await orderService.addOrder(user.id, {
          id: orderId,
          items: orderItems,
          subtotal: orderSubtotal,
          shippingCost: orderShippingCost,
          shippingLabel,
          total: orderTotal,
          recipientName,
          addressSummary,
        });
      }

      setConfirmation({
        orderId,
        recipientName,
        addressSummary,
        shippingLabel,
        totalPaid: orderTotal,
      });

      clearCart();
      setIsSubmitting(false);
    }, 600);
  };

  if (confirmation) {
    return (
      <View style={styles.confirmationContainer}>
        <View style={styles.successIconCircle}>
          <Ionicons name="checkmark-circle" size={60} color="#16a34a" />
        </View>

        <Text style={styles.confirmationTitle}>Order Confirmed!</Text>
        <Text style={styles.confirmationSubtitle}>
          Thank you, {confirmation.recipientName}. Your order{" "}
          <Text style={styles.orderIdText}>#{confirmation.orderId}</Text> has
          been placed.
        </Text>

        <View style={styles.confirmationCard}>
          <View style={styles.confirmationRow}>
            <Text style={styles.confirmationLabel}>Shipping Method</Text>
            <Text style={styles.confirmationValue}>
              {confirmation.shippingLabel}
            </Text>
          </View>
          <View style={styles.confirmationRow}>
            <Text style={styles.confirmationLabel}>Deliver To</Text>
            <Text style={styles.confirmationAddress}>
              {confirmation.addressSummary}
            </Text>
          </View>
          <View style={styles.confirmationDivider} />
          <View style={styles.confirmationRow}>
            <Text style={styles.confirmationTotalLabel}>Total Paid</Text>
            <Text style={styles.confirmationTotalValue}>
              {formatINR(confirmation.totalPaid)}
            </Text>
          </View>
        </View>

        <Pressable
          style={styles.doneButton}
          onPress={() => router.replace("/(tabs)")}
          accessibilityRole="button"
          accessibilityLabel="Continue shopping"
        >
          <Text style={styles.doneButtonText}>CONTINUE SHOPPING</Text>
        </Pressable>

        <Pressable
          style={styles.ordersButton}
          onPress={() => router.replace("/orders")}
          accessibilityRole="button"
          accessibilityLabel="View my orders"
        >
          <Text style={styles.ordersButtonText}>VIEW MY ORDERS</Text>
        </Pressable>
      </View>
    );
  }

  if (items.length === 0) {
    return (
      <View style={styles.container}>
        <ScreenHeader title="Checkout & Shipping" />
        <View style={styles.confirmationContainer}>
          <View style={styles.emptyIconCircle}>
            <Ionicons name="cart-outline" size={44} color={colors.orange} />
          </View>
          <Text style={styles.confirmationTitle}>Your Cart is Empty</Text>
          <Text style={styles.confirmationSubtitle}>
            Add items to your cart before proceeding to checkout.
          </Text>
          <Pressable
            style={styles.doneButton}
            onPress={() => router.replace("/explore")}
            accessibilityRole="button"
            accessibilityLabel="Browse products"
          >
            <Text style={styles.doneButtonText}>BROWSE PRODUCTS</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScreenHeader title="Checkout & Shipping" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Contact Information</Text>

          <FormField
            label="Full Name"
            placeholder="e.g. Anurag Chandra"
            value={values.fullName}
            onChangeText={(text) => handleFieldChange("fullName", text)}
            onBlur={() => handleFieldBlur("fullName")}
            error={errors.fullName}
            autoCapitalize="words"
            returnKeyType="next"
          />

          <FormField
            label="Email Address"
            placeholder="you@example.com"
            value={values.email}
            onChangeText={(text) => handleFieldChange("email", text)}
            onBlur={() => handleFieldBlur("email")}
            error={errors.email}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="next"
          />

          <FormField
            label="Phone Number"
            placeholder="10-digit mobile number"
            value={values.phone}
            onChangeText={(text) => handleFieldChange("phone", text)}
            onBlur={() => handleFieldBlur("phone")}
            error={errors.phone}
            keyboardType="phone-pad"
            maxLength={10}
            returnKeyType="next"
          />
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Shipping Address</Text>

          <FormField
            label="Street Address"
            placeholder="House no., Building, Street"
            value={values.addressLine1}
            onChangeText={(text) => handleFieldChange("addressLine1", text)}
            onBlur={() => handleFieldBlur("addressLine1")}
            error={errors.addressLine1}
            autoCapitalize="words"
            returnKeyType="next"
          />

          <View style={styles.rowFields}>
            <View style={styles.halfField}>
              <FormField
                label="City"
                placeholder="City"
                value={values.city}
                onChangeText={(text) => handleFieldChange("city", text)}
                onBlur={() => handleFieldBlur("city")}
                error={errors.city}
                autoCapitalize="words"
                returnKeyType="next"
              />
            </View>

            <View style={styles.halfField}>
              <FormField
                label="State"
                placeholder="State"
                value={values.state}
                onChangeText={(text) => handleFieldChange("state", text)}
                onBlur={() => handleFieldBlur("state")}
                error={errors.state}
                autoCapitalize="words"
                returnKeyType="next"
              />
            </View>
          </View>

          <FormField
            label="PIN Code"
            placeholder="6-digit PIN code"
            value={values.postalCode}
            onChangeText={(text) => handleFieldChange("postalCode", text)}
            onBlur={() => handleFieldBlur("postalCode")}
            error={errors.postalCode}
            keyboardType="number-pad"
            maxLength={6}
            returnKeyType="done"
          />
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Shipping Method</Text>
          <ShippingMethodSelector
            selectedMethod={values.shippingMethod}
            subtotal={subtotal}
            onSelect={handleSelectShipping}
            error={errors.shippingMethod}
          />
        </View>

        <OrderSummaryCard
          title="Payment Summary"
          subtotal={subtotal}
          shippingCost={shippingCost}
          total={total}
        />
      </ScrollView>

      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.bottomTotalLabel}>PAYABLE</Text>
          <Text style={styles.bottomTotalValue}>{formatINR(total)}</Text>
        </View>

        <Pressable
          onPress={handleSubmit}
          disabled={isSubmitting || items.length === 0}
          style={({ pressed }) => [
            styles.submitButton,
            (isSubmitting || items.length === 0) && styles.submitButtonDisabled,
            pressed && styles.submitButtonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Place order"
        >
          {isSubmitting ? (
            <ActivityIndicator size="small" color={colors.white} />
          ) : (
            <>
              <Text style={styles.submitButtonText}>PLACE ORDER</Text>
              <Ionicons name="checkmark-done" size={16} color={colors.white} />
            </>
          )}
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 110,
  },
  sectionCard: {
    backgroundColor: colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 16,
    marginBottom: 14,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: colors.charcoal,
    marginBottom: 14,
  },
  rowFields: {
    flexDirection: "row",
    gap: 12,
  },
  halfField: {
    flex: 1,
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
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  bottomTotalLabel: {
    fontSize: 10,
    fontWeight: "800",
    color: colors.muted,
    letterSpacing: 0.8,
  },
  bottomTotalValue: {
    fontSize: 19,
    fontWeight: "900",
    color: colors.charcoal,
  },
  submitButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.orange,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 24,
    gap: 6,
    minWidth: 156,
    elevation: 2,
    shadowColor: colors.orange,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  submitButtonText: {
    fontSize: 12.5,
    fontWeight: "800",
    color: colors.white,
    letterSpacing: 0.5,
  },
  confirmationContainer: {
    flex: 1,
    backgroundColor: colors.white,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  successIconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "#dcfce7",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  confirmationTitle: {
    fontSize: 24,
    fontWeight: "900",
    color: colors.charcoal,
    marginBottom: 8,
  },
  confirmationSubtitle: {
    fontSize: 14,
    color: colors.muted,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 20,
  },
  orderIdText: {
    fontWeight: "800",
    color: colors.charcoal,
  },
  confirmationCard: {
    width: "100%",
    backgroundColor: "#f8fafc",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 16,
    marginBottom: 24,
  },
  confirmationRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
    gap: 12,
  },
  confirmationLabel: {
    fontSize: 12.5,
    color: colors.muted,
    fontWeight: "600",
  },
  confirmationValue: {
    fontSize: 13,
    color: colors.charcoal,
    fontWeight: "700",
    textAlign: "right",
  },
  confirmationAddress: {
    flex: 1,
    fontSize: 12.5,
    color: colors.charcoal,
    fontWeight: "600",
    textAlign: "right",
  },
  confirmationDivider: {
    height: 1,
    backgroundColor: "#e2e8f0",
    marginVertical: 8,
  },
  confirmationTotalLabel: {
    fontSize: 14,
    fontWeight: "800",
    color: colors.charcoal,
  },
  confirmationTotalValue: {
    fontSize: 17,
    fontWeight: "900",
    color: colors.orange,
  },
  doneButton: {
    backgroundColor: colors.orange,
    paddingVertical: 13,
    paddingHorizontal: 32,
    borderRadius: 24,
  },
  doneButtonText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 0.6,
  },
  ordersButton: {
    marginTop: 10,
    paddingVertical: 11,
    paddingHorizontal: 28,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: colors.orange,
    backgroundColor: colors.white,
  },
  ordersButtonText: {
    color: colors.orange,
    fontSize: 12.5,
    fontWeight: "800",
    letterSpacing: 0.6,
  },
  emptyIconCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: "#fff7ed",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
});

