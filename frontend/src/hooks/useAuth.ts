import { useState, useEffect } from "react";
import type { User, AuthTokens, LoginDTO } from "@/types/user";
import { login as loginApi, logout as logoutApi, getProfile } from "@/api/auth";
import { setTokens, getAccessToken } from "@/utils/auth";

export const useProvideAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [tokens, setTokensState] = useState<AuthTokens | null>(null);

  const isAuthenticated = !!getAccessToken();

  useEffect(() => {
    const initAuth = async () => {
      const access = getAccessToken();

      if (!access) return;

      setTokensState({
        access,
        refresh: "",
      });

      try {
        const res = await getProfile();
        setUser(res.data);
      } catch (error) {
        setUser(null);
      }
    };

    initAuth();
  }, []);

  const login = async (data: LoginDTO) => {
      const res = await loginApi(data);

      setTokens(res.data);
      setTokensState(res.data);

      const userRes = await getProfile();
      setUser(userRes.data);
  };

  const logout = async () => {
    await logoutApi();
    setUser(null);
    setTokensState(null);
  };

  return {
    user,
    tokens,
    isAuthenticated,
    login,
    logout,
    setUser,
  };
};
