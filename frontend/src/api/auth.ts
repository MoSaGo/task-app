import api from "./axios";
import type { AuthTokens, LoginDTO, UserCreateDTO, User } from "@/types/user";
import { getRefreshToken, clearTokens } from "@/utils/auth";

export const login = (data: LoginDTO) => {
  return api.post<AuthTokens>("/users/login/", {
    username: data.email,
    password: data.password,
  });
};

export const getProfile = () => {
  return api.get<User>("/users/profile/");
};

export const register = (data: UserCreateDTO) => {
  return api.post("/users/register/", data);
};

export const refreshToken = (refresh: string) => {
  return api.post<AuthTokens>("/users/refresh/", { refresh });
};

export const logout = async () => {
  try {
    const refresh = getRefreshToken();

    if (refresh) {
      await api.post("/users/logout/", { refresh });
    }
  } catch (error) {
    // si falla backend igual cerramos sesión local
  } finally {
    clearTokens();
    window.location.href = "/login";
  }
};