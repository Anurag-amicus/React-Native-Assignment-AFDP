const mockAsyncStorageMap = new Map<string, string>();
const mockSecureStoreMap = new Map<string, string>();

const mockRouter = {
  push: jest.fn(),
  replace: jest.fn(),
  back: jest.fn(),
  canGoBack: jest.fn(() => true),
};

jest.mock("@react-native-async-storage/async-storage", () => ({
  __esModule: true,
  default: {
    getItem: jest.fn(async (key: string) => mockAsyncStorageMap.get(key) ?? null),
    setItem: jest.fn(async (key: string, value: string) => {
      mockAsyncStorageMap.set(key, value);
    }),
    removeItem: jest.fn(async (key: string) => {
      mockAsyncStorageMap.delete(key);
    }),
    clear: jest.fn(async () => {
      mockAsyncStorageMap.clear();
    }),
    getAllKeys: jest.fn(async () => Array.from(mockAsyncStorageMap.keys())),
    multiGet: jest.fn(async (keys: string[]) =>
      keys.map((key) => [key, mockAsyncStorageMap.get(key) ?? null])
    ),
    multiSet: jest.fn(async (entries: [string, string][]) => {
      entries.forEach(([key, value]) => mockAsyncStorageMap.set(key, value));
    }),
    multiRemove: jest.fn(async (keys: string[]) => {
      keys.forEach((key) => mockAsyncStorageMap.delete(key));
    }),
  },
}));

jest.mock("expo-secure-store", () => ({
  getItemAsync: jest.fn(async (key: string) => mockSecureStoreMap.get(key) ?? null),
  setItemAsync: jest.fn(async (key: string, value: string) => {
    mockSecureStoreMap.set(key, value);
  }),
  deleteItemAsync: jest.fn(async (key: string) => {
    mockSecureStoreMap.delete(key);
  }),
}));

jest.mock("expo-router", () => ({
  useRouter: () => mockRouter,
  useLocalSearchParams: jest.fn(() => ({})),
  Link: "Link",
  Stack: { Screen: "Screen" },
  Tabs: { Screen: "Screen" },
}));

jest.mock("expo-image", () => {
  const { Image } = jest.requireActual("react-native");
  return { Image };
});

jest.mock("@react-native-vector-icons/ionicons", () => ({
  __esModule: true,
  default: "Ionicons",
  Ionicons: "Ionicons",
}));

beforeEach(() => {
  mockAsyncStorageMap.clear();
  mockSecureStoreMap.clear();
  mockRouter.push.mockClear();
  mockRouter.replace.mockClear();
  mockRouter.back.mockClear();
  mockRouter.canGoBack.mockClear();
});
