import { ENV } from "@/config/env";
import { apiRequest } from "./apiClient";
import type { ApiResult } from "@/types/api";
import type { AuthUser, DummyJsonLoginResponse } from "@/types/auth";

export interface LoginPayload {
  accessToken: string;
  user: AuthUser;
}

class AuthService {
  private readonly baseUrl = ENV.apiBaseUrl;

  async login(
    username: string,
    password: string,
    options?: RequestInit
  ): Promise<ApiResult<LoginPayload>> {
    const res = await apiRequest<DummyJsonLoginResponse>(
      `${this.baseUrl}/auth/login`,
      {
        ...options,
        method: "POST",
        body: JSON.stringify({
          username: username.trim(),
          password,
          expiresInMins: 60,
        }),
      }
    );

    if (!res.success) {
      return res;
    }

    const { accessToken, id, username: uname, email, firstName, lastName, image } =
      res.data;

    return {
      success: true,
      status: res.status,
      data: {
        accessToken,
        user: {
          id,
          username: uname,
          email,
          firstName,
          lastName,
          image,
        },
      },
    };
  }
}

export const authService = new AuthService();

