import axios from "axios";
import { getAccessToken, getRefreshToken, setTokens, clearTokens } from "@/utils/auth";
import { refreshToken } from "./auth";

const api = axios.create({
  baseURL: "http://localhost:8000/api",
});


// 🔹 REQUEST INTERCEPTOR
api.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});


// 🔹 RESPONSE INTERCEPTOR (AUTO REFRESH)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    const isLoginRequest = originalRequest?.url?.includes("/users/login/");
    const isRefreshRequest = originalRequest?.url?.includes("/users/refresh/");


    if (isLoginRequest || isRefreshRequest) {
      return Promise.reject(error);
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refresh = getRefreshToken();

        if (!refresh) {
          clearTokens();
          return Promise.reject(error);
        }

        const res = await refreshToken(refresh);
        setTokens(res.data);

        originalRequest.headers.Authorization = `Bearer ${res.data.access}`;

        return api(originalRequest);
      } catch (err) {
        clearTokens();

        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  }
);

export default api;