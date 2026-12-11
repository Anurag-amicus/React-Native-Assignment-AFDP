/** Centralized public environment configuration (inlined at bundle time by Expo). */
export const ENV = {
  apiBaseUrl: (
    process.env.EXPO_PUBLIC_API_BASE_URL || "https://dummyjson.com"
  ).replace(/\/+$/, ""),
  enableDemoLogin: process.env.EXPO_PUBLIC_ENABLE_DEMO_LOGIN === "true",
  demoUsername: process.env.EXPO_PUBLIC_DEMO_USERNAME || "",
  demoPassword: process.env.EXPO_PUBLIC_DEMO_PASSWORD || "",
} as const;

