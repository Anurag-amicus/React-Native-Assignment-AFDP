import { createContext, type ReactNode, useCallback, useMemo, useReducer } from "react";
import type { Href } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";
import { authService } from "@/services/authService";
import type {
  AuthAction,
  AuthContextValue,
  AuthState,
  SignInResult,
} from "@/types/auth";

const AUTH_TOKEN_KEY = "online_express_access_token";
const AVATAR_KEY_PREFIX = "@online_express_avatar_";

function getAvatarStorageKey(userId: number): string {
  return `${AVATAR_KEY_PREFIX}${userId}`;
}

const INITIAL_AUTH_STATE: AuthState = {
  accessToken: null,
  user: null,
  pendingRedirect: null,
};

export const AuthContext = createContext<AuthContextValue | null>(null);

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "SIGN_IN":
      return {
        ...state,
        accessToken: action.payload.accessToken,
        user: action.payload.user,
      };

    case "SIGN_OUT":
      return {
        accessToken: null,
        user: null,
        pendingRedirect: null,
      };

    case "SET_PENDING_REDIRECT":
      return {
        ...state,
        pendingRedirect: action.payload,
      };

    case "UPDATE_AVATAR":
      if (!state.user) return state;
      return {
        ...state,
        user: { ...state.user, image: action.payload },
      };

    default:
      return state;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, INITIAL_AUTH_STATE);

  const signIn = useCallback(
    async (username: string, password: string): Promise<SignInResult> => {
      const res = await authService.login(username, password);
      if (!res.success) {
        return { success: false, error: res.error };
      }

      try {
        await SecureStore.setItemAsync(AUTH_TOKEN_KEY, res.data.accessToken);
      } catch (err) {
        console.warn("Failed to save access token in SecureStore:", err);
      }

      let savedAvatar: string | null = null;
      try {
        savedAvatar = await AsyncStorage.getItem(
          getAvatarStorageKey(res.data.user.id)
        );
      } catch (err) {
        console.warn("Failed to load avatar from AsyncStorage:", err);
      }

      dispatch({
        type: "SIGN_IN",
        payload: {
          accessToken: res.data.accessToken,
          user: {
            ...res.data.user,
            image: savedAvatar ?? res.data.user.image,
          },
        },
      });

      return { success: true };
    },
    []
  );

  const signOut = useCallback(async () => {
    try {
      await SecureStore.deleteItemAsync(AUTH_TOKEN_KEY);
    } catch (err) {
      console.warn("Failed to remove access token from SecureStore:", err);
    }
    dispatch({ type: "SIGN_OUT" });
  }, []);

  const setPendingRedirect = useCallback((path: Href | null) => {
    dispatch({ type: "SET_PENDING_REDIRECT", payload: path });
  }, []);

  const userId = state.user?.id;

  const updateAvatar = useCallback(
    (uri: string | undefined) => {
      dispatch({ type: "UPDATE_AVATAR", payload: uri });
      if (userId === undefined) return;

      const key = getAvatarStorageKey(userId);
      const storageOp = uri
        ? AsyncStorage.setItem(key, uri)
        : AsyncStorage.removeItem(key);

      storageOp.catch((err) => {
        console.warn("Failed to persist avatar in AsyncStorage:", err);
      });
    },
    [userId]
  );

  const isAuthenticated = Boolean(state.accessToken && state.user);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: state.user,
      accessToken: state.accessToken,
      isAuthenticated,
      pendingRedirect: state.pendingRedirect,
      signIn,
      signOut,
      setPendingRedirect,
      updateAvatar,
    }),
    [
      state.user,
      state.accessToken,
      state.pendingRedirect,
      isAuthenticated,
      signIn,
      signOut,
      setPendingRedirect,
      updateAvatar,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

