import type { Href } from "expo-router";

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image?: string;
}

export interface DummyJsonLoginResponse extends AuthUser {
  accessToken: string;
  refreshToken: string;
}

export interface AuthState {
  accessToken: string | null;
  user: AuthUser | null;
  pendingRedirect: Href | null;
}

export type AuthAction =
  | { type: "SIGN_IN"; payload: { accessToken: string; user: AuthUser } }
  | { type: "SIGN_OUT" }
  | { type: "SET_PENDING_REDIRECT"; payload: Href | null }
  | { type: "UPDATE_AVATAR"; payload: string | undefined };

export interface SignInResult {
  success: boolean;
  error?: string;
}

export interface AuthContextValue {
  user: AuthUser | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  pendingRedirect: Href | null;
  signIn: (username: string, password: string) => Promise<SignInResult>;
  signOut: () => Promise<void>;
  setPendingRedirect: (path: Href | null) => void;
  updateAvatar: (uri: string | undefined) => void;
}

