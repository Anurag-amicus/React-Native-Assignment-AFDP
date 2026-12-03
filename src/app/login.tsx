import React, { type ComponentRef, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { useAuth } from "@/hooks/useAuth";
import { colors } from "@/theme/colors";

const DEMO_USERNAME = "emilys";
const DEMO_PASSWORD = "emilyspass";

export default function LoginScreen() {
  const router = useRouter();
  const { signIn, isAuthenticated, setPendingRedirect } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [usernameError, setUsernameError] = useState<string | undefined>();
  const [passwordError, setPasswordError] = useState<string | undefined>();
  const [apiError, setApiError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const passwordInputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const didSignInRef = useRef(false);

  useEffect(() => {
    if (isAuthenticated) {
      didSignInRef.current = true;
    }
  }, [isAuthenticated]);

  useEffect(() => {
    return () => {
      if (!didSignInRef.current) {
        setPendingRedirect(null);
      }
    };
  }, [setPendingRedirect]);

  const validate = (u: string, p: string): boolean => {
    let valid = true;
    if (!u.trim()) {
      setUsernameError("Username is required.");
      valid = false;
    } else {
      setUsernameError(undefined);
    }

    if (!p) {
      setPasswordError("Password is required.");
      valid = false;
    } else {
      setPasswordError(undefined);
    }

    return valid;
  };

  const performLogin = async (u: string, p: string) => {
    Keyboard.dismiss();
    setApiError(null);

    if (!validate(u, p)) return;

    setIsSubmitting(true);
    const result = await signIn(u, p);
    setIsSubmitting(false);

    if (result.success) {
      didSignInRef.current = true;
    } else {
      setApiError(result.error ?? "Invalid username or password.");
    }
  };

  const handleQuickDemoLogin = () => {
    setUsername(DEMO_USERNAME);
    setPassword(DEMO_PASSWORD);
    setUsernameError(undefined);
    setPasswordError(undefined);
    performLogin(DEMO_USERNAME, DEMO_PASSWORD);
  };

  const handleBack = () => {
    setPendingRedirect(null);
    router.back();
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior="height">
      <View style={styles.header}>
        <Pressable
          onPress={handleBack}
          style={styles.backButton}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={22} color={colors.charcoal} />
        </Pressable>
        <Text style={styles.headerTitle}>Sign In</Text>
        <View style={styles.headerSpacer} />
      </View>

      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.heroBlock}>
            <View style={styles.iconCircle}>
              <Ionicons name="lock-closed" size={28} color={colors.orange} />
            </View>
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>
              Sign in with your account to access checkout and profile features.
            </Text>
          </View>

          <View style={styles.formCard}>
            {apiError ? (
              <View style={styles.apiErrorBanner}>
                <Ionicons name="alert-circle" size={16} color="#dc2626" />
                <Text style={styles.apiErrorText}>{apiError}</Text>
              </View>
            ) : null}

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>
                Username <Text style={styles.requiredMark}>*</Text>
              </Text>
              <TextInput
                value={username}
                onChangeText={(text) => {
                  setUsername(text);
                  if (usernameError) setUsernameError(undefined);
                  if (apiError) setApiError(null);
                }}
                placeholder="e.g. emilys"
                placeholderTextColor={colors.subtle}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
                onSubmitEditing={() => passwordInputRef.current?.focus()}
                style={[
                  styles.input,
                  usernameError ? styles.inputError : undefined,
                ]}
                accessibilityLabel="Username"
              />
              {usernameError ? (
                <Text style={styles.fieldErrorText}>{usernameError}</Text>
              ) : null}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>
                Password <Text style={styles.requiredMark}>*</Text>
              </Text>
              <View
                style={[
                  styles.passwordWrapper,
                  passwordError ? styles.inputError : undefined,
                ]}
              >
                <TextInput
                  ref={passwordInputRef}
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    if (passwordError) setPasswordError(undefined);
                    if (apiError) setApiError(null);
                  }}
                  placeholder="Enter password"
                  placeholderTextColor={colors.subtle}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                  returnKeyType="done"
                  onSubmitEditing={() => performLogin(username, password)}
                  style={styles.passwordInput}
                  accessibilityLabel="Password"
                />
                <Pressable
                  onPress={() => setShowPassword((prev) => !prev)}
                  hitSlop={8}
                  style={styles.eyeButton}
                  accessibilityRole="button"
                  accessibilityLabel={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  <Ionicons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={19}
                    color={colors.muted}
                  />
                </Pressable>
              </View>
              {passwordError ? (
                <Text style={styles.fieldErrorText}>{passwordError}</Text>
              ) : null}
            </View>

            <Pressable
              onPress={() => performLogin(username, password)}
              disabled={isSubmitting}
              style={({ pressed }) => [
                styles.submitButton,
                isSubmitting && styles.buttonDisabled,
                pressed && styles.buttonPressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Sign in"
            >
              {isSubmitting ? (
                <ActivityIndicator size="small" color={colors.white} />
              ) : (
                <Text style={styles.submitButtonText}>SIGN IN</Text>
              )}
            </Pressable>
          </View>

          <View style={styles.demoCard}>
            <View style={styles.demoTextGroup}>
              <Text style={styles.demoTitle}>Quick Demo Login</Text>
              <Text style={styles.demoCredentials}>
                Username: {DEMO_USERNAME} · Password: {DEMO_PASSWORD}
              </Text>
            </View>

            <Pressable
              onPress={handleQuickDemoLogin}
              disabled={isSubmitting}
              style={({ pressed }) => [
                styles.demoButton,
                isSubmitting && styles.buttonDisabled,
                pressed && styles.buttonPressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Quick Demo Login"
            >
              <Ionicons name="flash" size={14} color={colors.orange} />
              <Text style={styles.demoButtonText}>DEMO SIGN IN</Text>
            </Pressable>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: colors.charcoal,
  },
  headerSpacer: {
    width: 30,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 16,
    justifyContent: "center",
  },
  heroBlock: {
    alignItems: "center",
    marginBottom: 20,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.orangeLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: "900",
    color: colors.charcoal,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: colors.muted,
    textAlign: "center",
    maxWidth: 300,
    lineHeight: 18,
  },
  formCard: {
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
  apiErrorBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#fef2f2",
    borderWidth: 1,
    borderColor: "#fecaca",
    borderRadius: 10,
    padding: 10,
    marginBottom: 14,
  },
  apiErrorText: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: "600",
    color: "#dc2626",
  },
  fieldGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize: 12.5,
    fontWeight: "700",
    color: colors.charcoal,
    marginBottom: 6,
  },
  requiredMark: {
    color: colors.orange,
  },
  input: {
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: colors.borderInput,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    fontSize: 14,
    color: colors.charcoal,
  },
  passwordWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: colors.borderInput,
    borderRadius: 10,
    paddingLeft: 12,
    paddingRight: 8,
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 11,
    fontSize: 14,
    color: colors.charcoal,
  },
  eyeButton: {
    padding: 6,
  },
  inputError: {
    borderColor: "#ef4444",
    backgroundColor: "#fef2f2",
  },
  fieldErrorText: {
    fontSize: 11.5,
    fontWeight: "600",
    color: "#ef4444",
    marginTop: 5,
  },
  submitButton: {
    backgroundColor: colors.orange,
    borderRadius: 24,
    paddingVertical: 13,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
    elevation: 2,
    shadowColor: colors.orange,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  submitButtonText: {
    fontSize: 13,
    fontWeight: "800",
    color: colors.white,
    letterSpacing: 0.6,
  },
  demoCard: {
    backgroundColor: colors.orangeLight,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255, 84, 5, 0.25)",
    padding: 14,
    alignItems: "center",
    gap: 10,
  },
  demoTextGroup: {
    alignItems: "center",
  },
  demoTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: colors.charcoal,
  },
  demoCredentials: {
    fontSize: 12,
    color: colors.muted,
    marginTop: 2,
  },
  demoButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.orange,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 18,
  },
  demoButtonText: {
    fontSize: 12,
    fontWeight: "800",
    color: colors.orange,
    letterSpacing: 0.4,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
});
