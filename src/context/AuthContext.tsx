import React, { createContext, useCallback, useMemo, useReducer } from "react";
import type { Href } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { authService } from "@/services/authService";
import type {
  AuthAction,
  AuthContextValue,
  AuthState,
  SignInResult,
} from "@/types/auth";

const AUTH_TOKEN_KEY = "online_express_access_token";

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

export function AuthProvider({ children }: { children: React.ReactNode }) {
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

      dispatch({
        type: "SIGN_IN",
        payload: {
          accessToken: res.data.accessToken,
          user: res.data.user,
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

  const updateAvatar = useCallback((uri: string | undefined) => {
    dispatch({ type: "UPDATE_AVATAR", payload: uri });
  }, []);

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

