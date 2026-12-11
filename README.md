# Online Express — React Native Assignments

A modern e-commerce mobile application built with **React Native**, **Expo Router**, and **TypeScript**.

---

## 📋 Assignment Overview

### Assignment 1 — Setup & Hello React Native

**Problem Statement:**
Set up a new React Native application using Expo with TypeScript. Create a Welcome screen with an app title, description, and button. Clicking the button should log a message to the console.

**Key Deliverables & Implementation:**

- **Project Setup:** Initialized an Expo project with TypeScript and file-based routing (`expo-router`).
- **Welcome Screen UI:** Built a clean landing screen displaying the store title (_"Online Express"_), an introductory description, and action buttons.
- **Button Interaction:** Implemented a `<Pressable>` button that logs `"Welcome to React Native!"` to the console upon pressing.
- **Routing & Navigation:** Preserved the Welcome Screen at `src/app/welcome.tsx` with an additional navigation button to browse products (`router.push("/")`).

**Relevant Files:**

- [`src/app/welcome.tsx`](src/app/welcome.tsx) (Initial commit: `371d14b`)

---

### Assignment 2 — Product Card Component & Grid Listing

**Problem Statement:**
Create a reusable `ProductCard` component with an image, title, price, rating, and an "Add to Cart" button using React Native components and `StyleSheet`. Display 4+ cards in a responsive layout with TypeScript typing.

**Key Deliverables & Implementation:**

1. **Reusable Core Components:**
   - **`Card` ([`src/components/common/Card.tsx`](src/components/common/Card.tsx)):** Reusable container supporting multiple variants (`elevated`, `outlined`, `flat`) using `variantCardStyles`.
   - **`Button` ([`src/components/common/Button.tsx`](src/components/common/Button.tsx)):** Reusable button supporting multiple variants (`primary`, `secondary`, `outline`) managing container and text contrast styles.

2. **TypeScript Strict Typing:**
   - [`src/types/product.ts`](src/types/product.ts): Defines the `Product` data model (`id`, `name`, `category`, `price`, `rating`, `imageUrl`).
   - [`src/types/card.ts`](src/types/card.ts): Strongly typed `CardProps` and `CardVariant`.
   - [`src/types/button.ts`](src/types/button.ts): Strongly typed `ButtonProps` and `ButtonVariant`.

3. **Product Card Component ([`src/components/products/ProductCard.tsx`](src/components/products/ProductCard.tsx)):**
   - Composes the reusable `Card` and `Button` components.
   - Remote image loading with `resizeMode="cover"` and rounded corner clipping (`overflow: "hidden"`).
   - Category tag and single-line truncated title (`numberOfLines={1}`).
   - Formatted INR price display (`₹{price.toLocaleString()}`).
   - Star rating row using `@react-native-vector-icons/ionicons` vertically centered with the rating score and review count.
   - "Add to Cart" interaction displaying a native feedback alert (`Alert.alert`) and logging the action.

4. **Responsive 2-Column Grid Layout ([`src/app/index.tsx`](src/app/index.tsx)):**
   - Uses React Native's performant, virtualized `<FlatList>` with `numColumns={2}`.
   - Row spacing handled via `columnWrapperStyle` and equal card distribution with `flex: 1`.
   - Displays 8 products from [`src/data/products.json`](src/data/products.json).

5. **Fixed Full-Width App Header:**
   - Fixed header at the top outside of the scrollable list.
   - Integrated with `useSafeAreaInsets` from `react-native-safe-area-context` for seamless notch and status bar spacing on iOS and Android.

---

### Assignment 3 — Reusable Button & Card Library

**Problem Statement:**
Build reusable Button and Card components with multiple variants, sizes and disabled states.

**Key Deliverables & Implementation:**

1. **Enhanced Button Component ([`src/components/common/Button.tsx`](src/components/common/Button.tsx)):**
   - **5 Variants:** `primary`, `secondary`, `outline`, `danger`, and `generic` with coordinated container and text contrast styles.
   - **3 Sizes:** `small` (12px text / compact padding), `medium` (14px text / standard), and `large` (16px text / spacious padding).
   - **Disabled State:** `disabled?: boolean` prop that dims opacity (`0.5`), disables interactions, and sets accessible screen reader states.
   - **Flexible Children/Title:** Supports passing either `title="Label"` or nested `children` (icons, spinners, custom text).
   - **Tactile Pressed Feedback:** Smooth scale and opacity reduction on touch (`{ scale: 0.98 }`).
   - **Routing Link:** Built-in `href` prop utilizing Expo Router's `<Link asChild>`.

2. **Enhanced Card Component ([`src/components/common/Card.tsx`](src/components/common/Card.tsx)):**
   - **Variants:** `elevated` (3D shadow depth), `bordered` / `outlined` (2px boundary border), and `flat` (subtle surface background).
   - Clean container accepting custom layout and styling overrides.

---

### Assignment 4 — Quantity Selector & Dynamic Total

**Problem Statement:**
Build quantity selector with + and - buttons, dynamic total calculation and Add to Cart alert using useState.

**Key Deliverables & Implementation:**

1. **Centralized Theme Tokens ([`src/theme/colors.ts`](src/theme/colors.ts)):**
   - Migrated CSS variables from Next.js `@theme` (`orange`, `charcoal`, `border`, `surface`, etc.) to a centralized TypeScript color system for unified mobile styling.

2. **Pure QuantitySelector Component ([`src/components/common/QuantitySelector.tsx`](src/components/common/QuantitySelector.tsx)):**
   - Clean stepper pill with decrease (`−`) and increase (`+`) buttons and numeric quantity display.
   - Disabled button states when reaching `min` (default 1) or `max` (default 50).
   - Fully controlled component via `quantity` and `onChange(newQuantity)`.

3. **Dynamic Total & Alert Integration in ProductCard ([`src/components/products/ProductCard.tsx`](src/components/products/ProductCard.tsx)):**
   - Stateful local quantity managed via `useState(1)`.
   - Real-time dynamic total calculation: `totalPrice = price * quantity`.
   - Styled to match the Next.js product card with orange uppercase title, rating stars, unit price, quantity stepper, dynamic total, and "ADD TO CART" button.
   - Native `Alert.alert` dialog triggered on Add to Cart showing item count, product name, and formatted total price.

---

### Assignment 5 — Mini Product List Screen with Filters & Search

**Problem Statement:**
Create FlatList-based product listing with category filters and product count.

**Key Deliverables & Implementation:**

1. **Collapsible Mobile Filter Sidebar ([`src/components/products/filters/FilterSidebar.tsx`](src/components/products/filters/FilterSidebar.tsx)):**
   - Full mobile port of Next.js `Sidebar.tsx` with an interactive collapsible accordion (`FILTERS +/−`).
   - Integrates 5 sub-filter modules:
     - **Category Filter:** Multiple categories with active checkbox states and dynamic "More / Less" expansion.
     - **Brand Filter:** Brand options with checkboxes and "More / Less" expansion.
     - **Price Filter:** Bounded price ranges (`₹0 - ₹10,000`, `₹10,000 - ₹50,000`, etc.).
     - **Rating Filter:** Star threshold options (`★★★★ & above`, `★★★ & above`).
     - **Sort Filter:** Multi-field sorting (`Name`, `Price`, `Ratings`) with expandable directions (`A → Z`, `Low to High`, etc.) and a clear `×` button.

2. **Real-Time Search Bar ([`src/components/layout/SearchBar.tsx`](src/components/layout/SearchBar.tsx)):**
   - Live search input with instant filtering across product names, categories, and brands, featuring a quick-clear button.

3. **Dynamic Results Count Bar ([`src/components/products/ProductCountBar.tsx`](src/components/products/ProductCountBar.tsx)):**
   - Live results counter displaying `"Showing X of Y results"`, active query terms, and current sort direction.

4. **Async Service Architecture ([`src/services/productService.ts`](src/services/productService.ts)):**
   - Future-ready API layer with `getProducts(params)`, `getCategories()`, and `getBrands()`, decoupling UI components from the underlying data source.

5. **Integrated Product Grid ([`src/app/index.tsx`](src/app/index.tsx)):**
   - 2-column virtualized `<FlatList>` with sticky `<Header />`, collapsible filter accordion, product count status, and clean empty state (`"No products found"`).

---

### Assignment 6 — Static Home Screen & Modern Native Architecture

**Problem Statement:**
Build Home Screen with header, hero banner, categories, featured products and footer navigation.

**Key Deliverables & Implementation:**

1. **Native Bottom Tab Navigation ([`src/app/(tabs)/_layout.tsx`](src/app/(tabs)/_layout.tsx)):**
   - 4-tab thumb navigation (`Home`, `Explore`, `Cart`, `Profile`) with active brand tint, replacing the desktop website footer.

2. **Top App Bar & Floating Search Pill ([`src/components/layout/TopAppBar.tsx`](src/components/layout/TopAppBar.tsx)):**
   - Safe area status bar, brand logo on left, cart with live badge on right, and an integrated floating bubble search pill.

3. **Curated Hero Promo Card ([`src/components/home/HeroSection.tsx`](src/components/home/HeroSection.tsx)):**
   - Rounded promo card (`borderRadius: 20`) with high-res photography, dark scrim gradient, and "Explore Collection" CTA (no discount badges).

4. **Visual Category Cards ([`src/components/home/CategorySection.tsx`](src/components/home/CategorySection.tsx)):**
   - Horizontal scrolling cards with rounded borders (`borderRadius: 16`), distinct category icons, and high-res background imagery.

5. **Featured Products Strip ([`src/components/home/FeaturedSection.tsx`](src/components/home/FeaturedSection.tsx)):**
   - Horizontal scroll strip showcasing featured products using the modernized `ProductCard`.

6. **Native Enhancements Across App:**
   - **Cleaner Product Card Anatomy ([`src/components/products/ProductCard.tsx`](src/components/products/ProductCard.tsx)):** Soft elevation, floating rating badge, and streamlined Add to Cart pill.
   - **Filter Chips & Bottom Sheet ([`src/components/products/filters/FilterBottomSheet.tsx`](src/components/products/filters/FilterBottomSheet.tsx)):** Sticky quick-filter chips and native slide-up modal.
   - **Dedicated Cart & Profile ([`src/app/(tabs)/cart.tsx`](src/app/(tabs)/cart.tsx), [`src/app/(tabs)/profile.tsx`](src/app/(tabs)/profile.tsx)):** Interactive checkout and native account menu.

---

### Assignment 7 — Fetch & Display Products from REST API

**Problem Statement:**
Use `useEffect` and `fetch`/Axios to load products from API with loading, error and success states.

**Key Deliverables & Implementation:**

1. **Pure Fetch API Client ([`src/services/apiClient.ts`](src/services/apiClient.ts)):**
   - Lightweight, standalone fetch wrapper returning a strongly typed `ApiResult<T>` discriminated union (`{ success: true, data: T } | { success: false, status: number, error: string }`).
   - Standardizes JSON/text error parsing and intercepts `AbortError` cleanly with status `499` ("Request was cancelled.").

2. **Live REST API Integration ([`src/services/productService.ts`](src/services/productService.ts)):**
   - Directly fetches live catalog data from DummyJSON (`https://dummyjson.com/products` and `https://dummyjson.com/products/category-list`), supporting an optional `limit` parameter (`limit=8` on Home, `limit=0` for the full catalog).
   - Maps raw `ProductResponse` DTOs (`thumbnail`/`images`, flat `rating`) into clean domain `Product` models with INR price scaling.
   - Returns structured `ApiResult` directly without throwing uncaught exceptions.

3. **Animated Skeleton Loading Cards ([`src/components/products/ProductCardSkeleton.tsx`](src/components/products/ProductCardSkeleton.tsx)):**
   - Native animated looping pulse skeleton card replicating the exact visual layout and dimensions of `ProductCard` (image placeholder, category badge, 2-line title, price, and action button).
   - Provides `ProductGridSkeleton` for 2-column virtualized list loading, eliminating jarring spinners.

4. **Error Handling ([`src/app/(tabs)/explore.tsx`](src/app/(tabs)/explore.tsx)):**
   - User-friendly `ErrorView` displaying an alert circle icon and clear status message guiding users to pull down to refresh.

5. **Pull-to-Refresh Functionality:**
   - Native `RefreshControl` integrated into the Explore screen's `FlatList` with brand color palette (`colors.orange`), allowing smooth pull-down refreshes without unmounting the list or interrupting user flow.

6. **`AbortController` Lifecycle Cleanup:**
   - Full `AbortController` integration in `useEffect` across Explore Screen and Home Screen sections (`FeaturedSection` & `CategorySection`).
   - Automatically cancels pending requests on rapid filter/search inputs or screen unmounts, preventing state leaks and out-of-order responses.

7. **Production Performance & Architecture Optimizations:**
   - **`useDebounce` Hook ([`src/hooks/useDebounce.ts`](src/hooks/useDebounce.ts)):** 300ms debounce on search queries to eliminate redundant API/filter computations on every keystroke.
   - **Pure `async / await` Architecture:** All legacy `.then` and `Promise.resolve().then` chains converted to standard `try / catch / finally` blocks with early unmount guards (`isCurrent`).
   - **Route Params as Single Source of Truth:** Replaced redundant mirrored local state and render-time comparisons with Expo Router's `router.setParams()`.
   - **Optimized Image Pipeline (`expo-image`):** Integrated `expo-image` across `ProductCard`, `CategorySection`, `HeroSection`, and `cart` with `memory-disk` cache policies and fade transitions (`transition={200}`).
   - **Synchronized Skeleton Pulse (`usePulseAnimation`):** Unified skeleton pulse timer driving all cards simultaneously, preventing duplicate animation loops.
   - **Virtualized FlatList Tuning:** Configured `initialNumToRender`, `maxToRenderPerBatch`, `windowSize`, and `removeClippedSubviews` for smooth 60fps scrolling and reduced memory consumption on mobile.

---

### Assignment 8 — Product Listing with Search & Filter

**Problem Statement:**
Implement real-time search, category filter, sorting and empty states in product listing.

**Key Deliverables & Implementation:**

1. **Dual Action Toolbar ([`src/components/products/filters/FilterSortBar.tsx`](src/components/products/filters/FilterSortBar.tsx)):**
   - 50/50 split mobile action bar positioned directly beneath the live SearchBar:
     - **Left (`Filter`):** Shows options icon with active badge dot, opening the Category Filter bottom sheet.
     - **Right (`Sort`):** Shows swap vertical icon with active badge dot, opening the Sort bottom sheet.

2. **Category Filter Slide-Up Sheet ([`src/components/products/filters/FilterBottomSheet.tsx`](src/components/products/filters/FilterBottomSheet.tsx)):**
   - Dedicated category bottom sheet with drag handle, active count indicator, `"Reset"` action, and the full DummyJSON category checkbox hierarchy (`All`, `Beauty`, `Fragrances`, `Furniture`, `Groceries`, and `More / Less` across all 24 categories with formatted slug labels).

3. **Sort Slide-Up Sheet ([`src/components/products/filters/SortBottomSheet.tsx`](src/components/products/filters/SortBottomSheet.tsx)):**
   - Dedicated sorting bottom sheet with `"Clear"` action, expandable sort direction selectors (`Price: Low to High / High to Low`, `Rating: High to Low`, `Name: A → Z / Z → A`), and a sticky `"APPLY SORT"` footer.

4. **High-Performance In-Memory Filter Engine (`useMemo` in [`src/app/(tabs)/explore.tsx`](src/app/(tabs)/explore.tsx)):**
   - Fetches DummyJSON catalog data once on mount or pull-to-refresh, eliminating redundant network roundtrips.
   - Combines debounced search, active category, and sort criteria with 0ms latency and zero skeleton flickering when toggling filters.

5. **Empty State UI:**
   - Displays a clean search illustration, friendly message, and a one-tap `"Reset All Filters"` button that restores default listings.

---

### Assignment 9 — Checkout Shipping Form & Cart Context

**Problem Statement:**
Build a shipping form with validation, radio button shipping methods, and form submission backed by shared cart state.

**Key Deliverables & Implementation:**

1. **Global Cart Context ([`src/context/CartContext.tsx`](src/context/CartContext.tsx), [`src/types/cart.ts`](src/types/cart.ts)):**
   - `CartProvider` and `useCart()` hook managing `items`, `totalItems`, `subtotal`, `addItem`, `updateQuantity`, `removeItem`, and `clearCart` (with quantity clamped between `1` and `20`).
   - Wrapped around the root layout in [`src/app/_layout.tsx`](src/app/_layout.tsx) and connected to `ProductCard`, `TopAppBar`, the Cart tab badge, `CartScreen`, and `CheckoutScreen`.

2. **Modular Cart Components ([`src/components/cart/`](src/components/cart/)):**
   - **`CartItemCard`:** Cart row with thumbnail, category, title, remove confirmation, price, and `QuantitySelector`.
   - **`OrderSummaryCard`:** Reusable subtotal, delivery fee, and total summary shared between Cart and Checkout.
   - **`EmptyCartState` & `CartCheckoutBar`:** Empty cart call-to-action and sticky bottom checkout bar navigating to `/checkout`.

3. **Controlled Form Fields & Validation ([`src/components/checkout/FormField.tsx`](src/components/checkout/FormField.tsx), [`src/utils/checkoutValidation.ts`](src/utils/checkoutValidation.ts)):**
   - Controlled inputs for Contact Information (`fullName`, `email`, `phone`) and Shipping Address (`addressLine1`, `city`, `state`, `postalCode`).
   - Validates required fields, email format, 10-digit mobile numbers, and 6-digit PIN codes on blur and submit, with inline error messages and border highlights.

4. **Radio Button Shipping Methods ([`src/components/checkout/ShippingMethodSelector.tsx`](src/components/checkout/ShippingMethodSelector.tsx), [`src/types/checkout.ts`](src/types/checkout.ts)):**
   - Accessible `radiogroup` / `radio` cards for **Standard Delivery** (free above ₹4,000, otherwise ₹99), **Express Delivery** (₹199), and **Overnight Delivery** (₹349), updating the live payment summary.

5. **Checkout & Confirmation Flow ([`src/app/checkout.tsx`](src/app/checkout.tsx)):**
   - Keyboard-aware scrollable checkout screen with loading state on submission, an **Order Confirmed** summary screen with generated order ID, and automatic cart clearing (`clearCart()`).

---

### Assignment 10 — React Navigation Integration

**Problem Statement:**
Implement Stack and Bottom Tab Navigation for Home, Products, Cart, and Profile screens.

**Key Deliverables & Implementation:**

1. **Root Stack Navigator ([`src/app/_layout.tsx`](src/app/_layout.tsx)):**
   - Expo Router `<Stack>` managing top-level routes (`(tabs)`, `welcome`, `checkout`, and `product/[id]`) beneath the shared `TopAppBar`.

2. **Bottom Tab Navigator ([`src/app/(tabs)/_layout.tsx`](src/app/(tabs)/_layout.tsx)):**
   - 4-tab bar for **Home** (`index`), **Explore** (`explore`), **Cart** (`cart` with live `tabBarBadge`), and **Profile** (`profile`).

3. **Passing & Syncing Route Params:**
   - **Search Params:** Home's `SearchBar` navigates to `/explore` with `{ search }`, and `ExploreScreen` syncs `params.search` via `useLocalSearchParams`.
   - **Category Params:** `CategorySection` navigates to `/explore` with `{ category }`, updating the active category filter.
   - **Dynamic Product Route ([`src/app/product/[id].tsx`](src/app/product/[id].tsx)):** `ProductCard` navigates to `/product/[id]` with the product `id`, fetching details via `productService.getProductById(id)` with quantity selection and Add to Cart support.

4. **End-to-End Navigation Flow:**
   - Seamless navigation across Home → Explore → Product Details → Cart → Checkout → Order Confirmation → Home.

---

### Assignment 11 — Complete Home Screen with Dynamic Data

**Problem Statement:**
Fetch featured products dynamically and integrate navigation, search, and categories.

**Key Deliverables & Implementation:**

1. **Dynamic API Data & Pull-to-Refresh ([`src/app/(tabs)/index.tsx`](src/app/(tabs)/index.tsx)):**
   - `HomeScreen` fetches live categories (`productService.getCategories`) and featured products (`productService.getProducts`) via `useFetch`, coordinating `RefreshControl` pull-to-refresh across both sections.

2. **Search Navigation & Synced Header ([`src/components/layout/SearchBar.tsx`](src/components/layout/SearchBar.tsx), [`src/components/layout/TopAppBar.tsx`](src/components/layout/TopAppBar.tsx)):**
   - Renders a dedicated floating `SearchBar` at the top of the Home `ScrollView` to route search queries to `/explore`, paired with a clean `TopAppBar` showing the brand logo and live cart badge synced to `useCart()`.

3. **Reusable Sections ([`src/components/home/HeroSection.tsx`](src/components/home/HeroSection.tsx), [`src/components/home/CategorySection.tsx`](src/components/home/CategorySection.tsx), [`src/components/home/FeaturedSection.tsx`](src/components/home/FeaturedSection.tsx)):**
   - Composes `SearchBar`, `HeroSection`, `CategorySection`, and `FeaturedSection` (with skeleton placeholders and `ErrorView`) in a responsive vertical `ScrollView`.

---

### Assignment 12 — Complete Product Listing Screen

**Problem Statement:**
Build a full product listing screen with filters, sorting, and search.

**Key Deliverables & Implementation:**

1. **Mobile Filter & Sort Sheets ([`src/components/products/filters/`](src/components/products/filters/)):**
   - Adapts the desktop filter sidebar into mobile-friendly `FilterBottomSheet` (category selection & reset) and `SortBottomSheet` (Name, Price, and Rating in `asc`/`desc` order), triggered from `FilterSortBar`.

2. **Virtualized 2-Column Product Grid ([`src/app/(tabs)/explore.tsx`](src/app/(tabs)/explore.tsx)):**
   - `<FlatList>` with `numColumns={2}`, `ProductCard`, `ProductGridSkeleton`, pull-to-refresh `RefreshControl`, and `ProductCountBar` showing filtered vs. total counts and active sort/search state.

3. **Debounced Search & Empty State:**
   - 300ms debounced `SearchBar` (`useDebounce`) synced with route search params, combined with in-memory `useMemo` filtering and a `"Reset All Filters"` empty state.

---

### Assignment 13 — Cart Component Integration & Local Persistence

**Problem Statement:**
Build cart functionality with add/remove/update quantity using component communication and local persistence.

**Key Deliverables & Implementation:**

1. **Persistent Cart State ([`src/context/CartContext.tsx`](src/context/CartContext.tsx), [`src/types/cart.ts`](src/types/cart.ts)):**
   - `CartProvider` manages `items`, `totalItems`, `subtotal`, `addItem`, `updateQuantity`, `removeItem`, and `clearCart` across all screens.
   - Hydrates cart state on launch and persists updates to `@react-native-async-storage/async-storage` (`@online_express_cart`) using an `isHydrated` guard.

2. **Quantity Updates & Component Communication ([`src/components/cart/CartItemCard.tsx`](src/components/cart/CartItemCard.tsx), [`src/components/products/ProductCard.tsx`](src/components/products/ProductCard.tsx)):**
   - `ProductCard` and `ProductDetailScreen` add items into shared cart state; `CartItemCard` connects `QuantitySelector` (`1..20`) and item removal confirmation back to `CartContext`.

3. **Subtotal Calculation & Empty State ([`src/components/cart/OrderSummaryCard.tsx`](src/components/cart/OrderSummaryCard.tsx), [`src/components/cart/EmptyCartState.tsx`](src/components/cart/EmptyCartState.tsx), [`src/app/(tabs)/cart.tsx`](src/app/(tabs)/cart.tsx)):**
   - Live subtotal, delivery threshold calculation (free above ₹4,000, otherwise ₹99), sticky `CartCheckoutBar`, and an `EmptyCartState` with a `"START SHOPPING"` CTA.

---

### Assignment 14 — Custom Hooks (`useCart`, `useFetch` & `useDebounce`)

**Problem Statement:**
Create reusable custom hooks for cart state, API fetching, and debounced search, and refactor components to use them.

**Key Deliverables & Implementation:**

1. **`useCart` Hook ([`src/hooks/useCart.ts`](src/hooks/useCart.ts)):**
   - Dedicated hook consuming `CartContext` with a clear provider boundary check, used across `ProductCard`, `ProductDetailScreen`, `TopAppBar`, tab navigation, `CartScreen`, and `CheckoutScreen`.

2. **`useFetch` Hook ([`src/hooks/useFetch.ts`](src/hooks/useFetch.ts)):**
   - Generic data-fetching hook (`useFetch<T>`) built for `ApiResult<T>` services with `AbortController` cleanup, `enabled` conditional fetching, `refetch()`, and separate `loading` vs. `refreshing` states for pull-to-refresh.

3. **`useDebounce` Hook ([`src/hooks/useDebounce.ts`](src/hooks/useDebounce.ts)):**
   - Generic debounce hook with timer cleanup used to debounce search input in `ExploreScreen`.

4. **Refactored Components:**
   - Replaced manual `useEffect` + `AbortController` + loading/error boilerplate with `useFetch` across [`src/app/(tabs)/index.tsx`](src/app/(tabs)/index.tsx), [`src/app/(tabs)/explore.tsx`](src/app/(tabs)/explore.tsx), and [`src/app/product/[id].tsx`](src/app/product/%5Bid%5D.tsx).

---

### Assignment 15 — Authentication Flow & Protected Routes

**Problem Statement:**
Implement Login, Logout, and Protected Routes using Context API and React Navigation / Expo Router.

**Key Deliverables & Implementation:**

1. **`AuthContext` & `useAuth` ([`src/context/AuthContext.tsx`](src/context/AuthContext.tsx), [`src/hooks/useAuth.ts`](src/hooks/useAuth.ts), [`src/types/auth.ts`](src/types/auth.ts)):**
   - Manages `accessToken`, `user`, `isAuthenticated`, and `pendingRedirect` via `useReducer` (`SIGN_IN`, `SIGN_OUT`, `SET_PENDING_REDIRECT`, `UPDATE_AVATAR`).
   - Persists and clears the JWT `accessToken` using `expo-secure-store` (configured in [`app.json`](app.json)).

2. **DummyJSON Auth Service ([`src/services/authService.ts`](src/services/authService.ts)):**
   - Authenticates against `POST https://dummyjson.com/auth/login` via `apiRequest`, returning the `accessToken` and full user profile (`id`, `username`, `email`, `firstName`, `lastName`, `image`).

3. **Login Screen ([`src/app/login.tsx`](src/app/login.tsx)):**
   - Android-focused `KeyboardAvoidingView` + `ScrollView` (`keyboardShouldPersistTaps="handled"`) + outside-tap dismissal.
   - Controlled Username & Password inputs with show/hide password toggle, inline validation, API error banner, focus chaining, and a 1-tap **Quick Demo Login** (`emilys` / `emilyspass`).

4. **Navigation Guards & Post-Login Redirect ([`src/app/_layout.tsx`](src/app/_layout.tsx)):**
   - Uses Expo Router `<Stack.Protected>` to guard `/checkout` (`guard={isAuthenticated}`) and `/login` (`guard={!isAuthenticated}`).
   - Unauthenticated checkout attempts from [`src/app/(tabs)/cart.tsx`](src/app/(tabs)/cart.tsx) route to `/login` and automatically redirect to `/checkout` upon sign-in; [`src/app/(tabs)/profile.tsx`](src/app/(tabs)/profile.tsx) displays either a guest Sign In card or the authenticated user profile with working Sign Out.

---

### Assignment 16 — Global Cart Context (`useReducer` + `AsyncStorage`)

**Problem Statement:**
Persist cart globally using Context API + `useReducer` + `AsyncStorage`.

**Key Deliverables & Implementation:**

1. **Reducer Pattern ([`src/context/CartContext.tsx`](src/context/CartContext.tsx), [`src/types/cart.ts`](src/types/cart.ts)):**
   - Uses `useReducer(cartReducer, INITIAL_CART_STATE)` with strongly typed `CartState` (`items`, `isHydrated`) and `CartAction` (`HYDRATE_CART`, `ADD_ITEM`, `UPDATE_QUANTITY`, `REMOVE_ITEM`, `CLEAR_CART`).

2. **Global State & `AsyncStorage` Persistence:**
   - Hydrates saved items from `@react-native-async-storage/async-storage` (`@online_express_cart`) on mount and persists updates after hydration.
   - Exposes `items`, `totalItems` (`items.length`), `subtotal`, and memoized dispatch actions via `useCart()`.

---

### Assignment 17 — Checkout Flow Integration

**Problem Statement:**
Integrate cart data, shipping form, and order placement flow.

**Key Deliverables & Implementation:**

1. **Cart & Order Summary Integration ([`src/app/checkout.tsx`](src/app/checkout.tsx), [`src/components/cart/OrderSummaryCard.tsx`](src/components/cart/OrderSummaryCard.tsx)):**
   - Reads live `items`, `subtotal`, and `clearCart` from `useCart()`, dynamically updating delivery cost (`getShippingCost`) and total payable as the user switches shipping methods.

2. **Order Placement & Navigation Flow:**
   - Validates controlled shipping fields, places the order on **PLACE ORDER**, clears the cart via `clearCart()`, displays an **Order Confirmed** summary with generated order ID, and routes back to Home (`/(tabs)`).

---

### Assignment 18 — Camera & Image Picker Integration

**Problem Statement:**
Allow users to upload profile images using Camera and Gallery Image Picker with runtime permissions handling and live preview.

**Key Deliverables & Implementation:**

1. **Expo Image Picker & Native Config ([`app.json`](app.json)):**
   - Installed `expo-image-picker` (SDK 58 compatible) and configured its plugin with `photosPermission`, `cameraPermission`, and `microphonePermission: false` for Android.

2. **Camera & Gallery Picker ([`src/components/profile/ProfileAvatarPicker.tsx`](src/components/profile/ProfileAvatarPicker.tsx)):**
   - Integrates `ImagePicker.useCameraPermissions()` and `ImagePicker.useMediaLibraryPermissions()`.
   - Handles granted, denied, and permanently denied (`canAskAgain === false` → `Linking.openSettings()`) states gracefully.
   - Launches `launchCameraAsync` or `launchImageLibraryAsync` with `mediaTypes: ["images"]` and 1:1 square cropping (`allowsEditing: true`, `aspect: [1, 1]`, `quality: 0.8`).

3. **Live Image Preview & Persistence ([`src/app/(tabs)/profile.tsx`](src/app/(tabs)/profile.tsx), [`src/context/AuthContext.tsx`](src/context/AuthContext.tsx)):**
   - Renders a tappable circular `expo-image` avatar with camera badge and a slide-up modal showing a `96×96` preview alongside **Take Photo**, **Choose from Gallery**, and **Remove Photo** actions.
   - Persists custom avatar URIs per user in `@react-native-async-storage/async-storage` (`@online_express_avatar_<userId>`) and restores them on `signIn`.

---

### Assignment 19 — Performance Optimization

**Problem Statement:**
Optimize `FlatList` rendering, memoize components, apply `useMemo`/`useCallback`, and debounce search input for smoother mobile performance.

**Key Deliverables & Implementation:**

1. **`FlatList` Optimization ([`src/app/(tabs)/explore.tsx`](src/app/(tabs)/explore.tsx), [`src/components/home/CategorySection.tsx`](src/components/home/CategorySection.tsx), [`src/components/home/FeaturedSection.tsx`](src/components/home/FeaturedSection.tsx), [`src/app/(tabs)/cart.tsx`](src/app/(tabs)/cart.tsx)):**
   - Configured `initialNumToRender`, `maxToRenderPerBatch`, `windowSize`, and Android `removeClippedSubviews` along with module-level `keyExtractor` functions.
   - Added `getItemLayout` for fixed-width horizontal cards (`CategorySection` `136px`, `FeaturedSection` `200px`) and stabilized `renderItem` / `renderEmpty` callbacks with `useCallback`.

2. **`React.memo` & Split `CartContext` ([`src/context/CartContext.tsx`](src/context/CartContext.tsx), [`src/hooks/useCart.ts`](src/hooks/useCart.ts)):**
   - Memoized `ProductCard`, `CartItemCard`, `CategoryCard`, `HeroSection`, `CategorySection`, and `FeaturedSection` with `React.memo`.
   - Split `CartContext` into `CartStateContext` (`useCartState`) and `CartActionsContext` (`useCartActions`), preventing `ProductCard` and `ProductDetailScreen` from re-rendering when cart quantities or totals change.

3. **`useMemo`, `useCallback` & Payload Scoping ([`src/services/productService.ts`](src/services/productService.ts), [`src/app/(tabs)/index.tsx`](src/app/(tabs)/index.tsx)):**
   - Added a `limit` option to `productService.getProducts` (`limit: 8` on Home vs. `limit: 0` on Explore) and memoized `filteredProducts`, `displayedCategories`, and event callbacks.

4. **Debounced Search Input ([`src/hooks/useDebounce.ts`](src/hooks/useDebounce.ts)):**
   - Applies a 300ms debounce delay to `ExploreScreen`'s search query before running in-memory filtering.

---

### Assignment 20 — Unit Testing

**Problem Statement:**
Write unit tests for `ProductCard` and Cart components using Jest and React Native Testing Library (`10+` test cases focused on rendering, UI interactions, and cart actions).

**Key Deliverables & Implementation:**

1. **Jest & Testing Library Setup ([`package.json`](package.json), [`jest.setup.ts`](jest.setup.ts), [`tsconfig.json`](tsconfig.json), [`eslint.config.js`](eslint.config.js)):**
   - Configured `jest-expo`, `@testing-library/react-native`, `@types/jest`, and `"test": "jest"` targeting `**/__tests__/**/*.test.[jt]s?(x)`.
   - Added in-memory mocks in `jest.setup.ts` for `@react-native-async-storage/async-storage` and `expo-secure-store`, along with `expo-router`, `expo-image`, and `@react-native-vector-icons/ionicons` mocks reset before each test.

2. **`ProductCard` Tests ([`src/__tests__/ProductCard.test.tsx`](src/__tests__/ProductCard.test.tsx)) — 4 Tests:**
   - Verifies product details, rating, and formatted INR price rendering, quantity stepper updates with minimum (`1`) disabled state, dispatching `addItem` into `CartProvider` with `Alert.alert` and quantity reset, and navigation to `/product/[id]`.

3. **Cart UI Component Tests ([`src/__tests__/CartComponents.test.tsx`](src/__tests__/CartComponents.test.tsx)) — 5 Tests:**
   - Tests `QuantitySelector` bounds (`min`/`max`) and `onChange`, `EmptyCartState` `"START SHOPPING"` callback, `OrderSummaryCard` paid (`₹99`) vs. `FREE` delivery rendering, and `CartItemCard` line-total display, quantity updates, and removal callbacks.

4. **`CartScreen` Integration Tests ([`src/__tests__/CartScreen.test.tsx`](src/__tests__/CartScreen.test.tsx)) — 5 Tests:**
   - Verifies empty-cart navigation to `/explore`, AsyncStorage cart hydration (`@online_express_cart`) with subtotal and delivery calculations, live quantity updates crossing into `FREE` delivery above `₹4,000`, destructive `Alert.alert` item removal back to empty state, and unauthenticated checkout redirection to `/login`.

---

### Assignment 21 — Production Readiness

**Problem Statement:**
Configure environment variables, global error boundaries, APK/AAB builds, and production settings.

**Key Deliverables & Implementation:**

1. **Environment Variables ([`.env.example`](.env.example), [`src/config/env.ts`](src/config/env.ts), [`.gitignore`](.gitignore)):**
   - Added `.env` (gitignored) and committed `.env.example` documenting `EXPO_PUBLIC_API_BASE_URL`, `EXPO_PUBLIC_ENABLE_DEMO_LOGIN`, `EXPO_PUBLIC_DEMO_USERNAME`, and `EXPO_PUBLIC_DEMO_PASSWORD`.
   - Centralized runtime config in `ENV` (`src/config/env.ts`), replacing hardcoded `https://dummyjson.com` URLs in [`authService.ts`](src/services/authService.ts) and [`productService.ts`](src/services/productService.ts) and gating Quick Demo Login in [`login.tsx`](src/app/login.tsx).

2. **Global Error Boundary ([`src/app/_layout.tsx`](src/app/_layout.tsx)):**
   - Exported Expo Router's root `ErrorBoundary({ error, retry }: ErrorBoundaryProps)` reusing [`ErrorView.tsx`](src/components/common/ErrorView.tsx) with a **TRY AGAIN** recovery CTA and `__DEV__`-only error details.

3. **App Metadata & EAS Build Profiles ([`app.json`](app.json), [`eas.json`](eas.json)):**
   - Updated display name to `"Online Express"` in `app.json`.
   - Configured `preview` (`buildType: "apk"`, demo login enabled) and `production` (`buildType: "app-bundle"` for Play Store `.aab`, demo login disabled).

---

### Assignment 22 — Order History Screen

**Problem Statement:**
Build an order listing screen with status badges, filters, reorder functionality, and empty state.

**Key Deliverables & Implementation:**

1. **Order Types, Status Metadata & Seed Data ([`src/types/order.ts`](src/types/order.ts), [`src/data/orders.json`](src/data/orders.json)):**
   - Defined `Order`, `OrderStatus` (`"Processing" | "Shipped" | "Delivered" | "Cancelled"`), `OrderFilterStatus`, `ORDER_STATUS_FILTERS`, and `ORDER_STATUS_META` styling metadata.
   - Added initial sample orders in `orders.json` covering `Processing`, `Shipped`, and `Delivered` statuses while leaving `Cancelled` empty to exercise the filtered empty state.

2. **User-Scoped `orderService` ([`src/services/orderService.ts`](src/services/orderService.ts)):**
   - Stores order history per signed-in user in `AsyncStorage` (`@online_express_orders_<userId>`), seeding from `orders.json` on first access and prepending new `"Processing"` orders via `addOrder`.

3. **Protected Route, Checkout & Profile Integration ([`src/app/_layout.tsx`](src/app/_layout.tsx), [`src/app/checkout.tsx`](src/app/checkout.tsx), [`src/app/(tabs)/profile.tsx`](src/app/(tabs)/profile.tsx)):**
   - Guarded `/orders` inside `<Stack.Protected guard={isAuthenticated}>` alongside `/checkout`.
   - Connected `CheckoutScreen` submission to `orderService.addOrder(...)` with a **VIEW MY ORDERS** confirmation action.
   - Wired `ProfileScreen`'s **My Orders** row to redirect guests via `/login` (`pendingRedirect("/orders")`), display live per-user order counts, and call `clearCart()` alongside `signOut()`.

4. **Order Cards, Status Filters, Reorder & Empty State ([`src/app/orders.tsx`](src/app/orders.tsx), [`src/components/orders/`](src/components/orders/)):**
   - Built `OrderStatusFilter` (horizontal pills with counts), memoized `OrderCard` (order ID, date, status badge, item thumbnails, total paid, and **REORDER** button), and `EmptyOrdersState`.
   - Tapping **REORDER** adds all order items back into `CartContext` via `useCartActions()` and navigates directly to `/cart`.

---

### Final Project — E-Commerce Mobile App

**Problem Statement:**
Build a complete React Native e-commerce app with Home, Products, Cart, Checkout, and Orders screens using API integration, Context API, navigation, hooks, `AsyncStorage`, and responsive UI.

**Summary:**
Integrates all assignments into **Online Express**—a complete Expo Router mobile app featuring DummyJSON catalog & auth APIs, split `CartContext` (`useReducer` + `AsyncStorage`), `AuthContext` (`SecureStore` + camera/gallery avatar picker), user-scoped order history (`orderService`), shared `formatINR` formatting, a root `ErrorBoundary`, 14 Jest/RNTL component tests, and EAS `apk`/`app-bundle` build profiles.

---

## 📁 Project Structure

```text
src/
├── __tests__/
│   ├── CartComponents.test.tsx  # Unit tests for QuantitySelector, EmptyCartState, OrderSummaryCard & CartItemCard
│   ├── CartScreen.test.tsx      # Cart screen flow tests (AsyncStorage hydration, totals, removal, auth redirect)
│   └── ProductCard.test.tsx     # ProductCard render, stepper, CartContext add & detail route tests
├── app/
│   ├── _layout.tsx              # Root Stack with ErrorBoundary, AuthProvider, CartProvider & Stack.Protected
│   ├── (tabs)/                  # Native bottom tab navigator
│   │   ├── _layout.tsx          # 4-tab bar with TopAppBar (Home, Explore, Cart with badge, Profile)
│   │   ├── index.tsx            # Home screen (SearchBar, Hero, Categories, Featured + pull-to-refresh)
│   │   ├── explore.tsx          # Product catalog with search, filter/sort sheets & grid
│   │   ├── cart.tsx             # Cart screen consuming useCart & guarded checkout navigation
│   │   └── profile.tsx          # Guest Sign In card or authenticated profile + ProfileAvatarPicker
│   ├── product/
│   │   └── [id].tsx             # Dynamic Product Details screen (useFetch + getProductById)
│   ├── checkout.tsx             # Protected checkout shipping form, shipping methods & confirmation
│   ├── login.tsx                # Login screen with DummyJSON auth & Quick Demo Login
│   ├── orders.tsx               # Protected order history screen with status filters & reorder flow
│   └── welcome.tsx              # Welcome screen
├── components/
│   ├── cart/
│   │   ├── CartCheckoutBar.tsx  # Sticky bottom checkout bar
│   │   ├── CartItemCard.tsx     # Cart item row with quantity stepper & remove action
│   │   ├── EmptyCartState.tsx   # Empty cart state with browse CTA
│   │   └── OrderSummaryCard.tsx # Reusable order summary card (Cart & Checkout)
│   ├── checkout/
│   │   ├── FormField.tsx        # Controlled TextInput with validation error display
│   │   └── ShippingMethodSelector.tsx # Accessible radio button shipping options
│   ├── common/
│   │   ├── Button.tsx           # Reusable Button component (variants, sizes, disabled)
│   │   ├── Card.tsx             # Reusable Card container (variants)
│   │   ├── ErrorView.tsx        # Reusable error state component
│   │   └── QuantitySelector.tsx # Reusable stepper pill with min/max bounds
│   ├── home/
│   │   ├── CategorySection.tsx  # Visual category cards horizontal scroll
│   │   ├── FeaturedSection.tsx  # Featured products horizontal strip
│   │   └── HeroSection.tsx      # Curated Hero promo card
│   ├── layout/
│   │   ├── ScreenHeader.tsx     # Subtle shared back-navigation header for stack screens
│   │   ├── SearchBar.tsx        # Floating bubble search pill (Home & Explore)
│   │   └── TopAppBar.tsx        # Brand logo & synced cart badge for tab screens
│   ├── orders/
│   │   ├── EmptyOrdersState.tsx # Empty order history & filtered empty state with reset CTA
│   │   ├── OrderCard.tsx        # Memoized order card with status badge, items & reorder CTA
│   │   └── OrderStatusFilter.tsx # Horizontal status filter pills with live counts
│   ├── products/
│   │   ├── filters/
│   │   │   ├── CategoryFilter.tsx    # Category checkboxes with "More/Less"
│   │   │   ├── FilterBottomSheet.tsx # Category slide-up filter sheet modal
│   │   │   ├── FilterSortBar.tsx     # 50/50 Dual action bar (Filter left, Sort right)
│   │   │   ├── SortBottomSheet.tsx   # Sorting slide-up sheet modal
│   │   │   └── SortFilter.tsx        # Radio group with expand/collapse sort directions
│   │   ├── ProductCard.tsx           # ProductCard with details navigation & Add to Cart
│   │   ├── ProductCardSkeleton.tsx   # Pulsing animated skeleton loading card & grid
│   │   └── ProductCountBar.tsx       # Dynamic results count & active sort indicator
│   └── profile/
│       └── ProfileAvatarPicker.tsx   # Camera/gallery avatar picker, permissions & preview modal
├── config/
│   └── env.ts                   # Centralized EXPO_PUBLIC_ environment configuration
├── context/
│   ├── AuthContext.tsx          # Auth state provider (useReducer, SecureStore token & AsyncStorage avatar)
│   └── CartContext.tsx          # Split CartState/CartActions providers (useReducer + AsyncStorage)
├── data/
│   └── orders.json              # Initial seeded order history across delivery statuses
├── hooks/
│   ├── useAuth.ts               # Custom hook for consuming AuthContext
│   ├── useCart.ts               # Custom hooks (useCartState, useCartActions, useCart)
│   ├── useDebounce.ts           # Reusable generic debounce hook with timer cleanup
│   └── useFetch.ts              # Generic API fetching hook with AbortController & refetch
├── services/
│   ├── apiClient.ts             # Lightweight fetch wrapper with AbortError handling & ApiResult
│   ├── authService.ts           # DummyJSON authentication service (POST /auth/login)
│   ├── orderService.ts          # User-scoped AsyncStorage order persistence & retrieval
│   └── productService.ts        # Async service layer for fetching & mapping API products
├── theme/
│   └── colors.ts                # Centralized color tokens
├── types/
│   ├── api.ts                   # ApiResult, ApiSuccess, ApiFailure discriminated union
│   ├── auth.ts                  # AuthUser, AuthState, AuthAction & AuthContextValue types
│   ├── button.ts                # Button types, sizes, variants & styles
│   ├── card.ts                  # Card types, variants & styles
│   ├── cart.ts                  # CartItem, CartState, CartAction & split CartContext types
│   ├── checkout.ts              # Shipping method options, form values & errors
│   ├── filter.ts                # Filter props, ranges, sort options & directions
│   ├── order.ts                 # Order, OrderStatus, status filters & badge metadata types
│   └── product.ts               # Product, ProductResponse & DummyJsonProductsResponse types
└── utils/
    ├── checkoutValidation.ts    # Field-level & full shipping form validation helpers
    └── format.ts                # Shared INR currency formatting helper (formatINR)
```

---

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in any local values:

```bash
cp .env.example .env
```

### 3. Start the Development Server

```bash
npx expo start -c
```

### 4. Open the App

- Scan the QR code using **Expo Go** on Android or iOS.
- Press `a` to open in an Android Emulator.
- Press `i` to open in an iOS Simulator.
- Press `w` to run on Web.

### 5. Run Unit Tests

```bash
npm test
```

### 6. Build APK / Production AAB (EAS)

```bash
npx eas-cli@latest build --platform android --profile preview
npx eas-cli@latest build --platform android --profile production
```
