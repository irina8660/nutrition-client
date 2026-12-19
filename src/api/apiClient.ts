import axios from "axios";
import { getApiBaseUrl } from "@/lib/getApiBaseUrl";
import { apiRoutes } from "./apiRoutes";
import { useAuthStore } from "@/store/authStore";

export const instance = axios.create({
  baseURL: typeof window === "undefined" ? getApiBaseUrl() : "/api-proxy",
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

instance.interceptors.response.use(
  (responce) => {
    return responce;
  },
  async (error) => {
    const status = error.response?.status;
    const originalRequest = error.config;
    const url = originalRequest?.url ?? "";
    const isAuthCredentialRequest =
      url.includes(apiRoutes.logIn) ||
      url.includes(apiRoutes.signUp) ||
      url.includes(apiRoutes.refresh);

    if (status !== 401 || isAuthCredentialRequest || originalRequest._retry) {
      return Promise.reject(error);
    }
    originalRequest._retry = true;

    try {
      await instance.post(apiRoutes.refresh);
      return instance(originalRequest);
    } catch (refreshError) {
      useAuthStore.getState().clear();
      return Promise.reject(refreshError);
    }
  },
);
