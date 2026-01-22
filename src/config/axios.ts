import axios from "axios";
import { setupCache } from "axios-cache-interceptor";
import { ENV } from "@/config/env.config";

const rawAxiosInstance = axios.create({
  baseURL: ENV.BASE_URL,
});

const axiosInstance = setupCache(rawAxiosInstance, {
  ttl: 1000 * 5,
});

axiosInstance.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const accessToken = localStorage?.getItem("admin_token");
      if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      if (typeof window !== "undefined") {
        localStorage?.removeItem("admin_token");
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
