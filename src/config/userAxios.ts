import axios from "axios";
import { ENV } from "@/config/env.config";

const userAxiosInstance = axios.create({
  baseURL: ENV.BASE_URL,
});

// Flag to prevent multiple token refresh requests
let isRefreshing = false;
// Store pending requests that should be retried after token refresh
interface QueueItem {
  resolve: (value: string | null) => void;
  reject: (reason?: any) => void;
}

let failedQueue: QueueItem[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });

  failedQueue = [];
};

userAxiosInstance.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const accessToken = localStorage?.getItem("accessToken");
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

userAxiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If error is 401 Unauthorized and we haven't tried to refresh the token yet
    if (
      error.response &&
      error.response.status === 401 &&
      !originalRequest._retry
    ) {
      if (isRefreshing) {
        // If a refresh is already in progress, add this request to the queue
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return userAxiosInstance(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      // Try to refresh the token
      try {
        const refreshToken = localStorage.getItem("refreshToken");

        if (!refreshToken) {
          // No refresh token available, logout the user
          localStorage.removeItem("user");
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
          window.dispatchEvent(new Event("auth-state-changed"));
          return Promise.reject(error);
        }

        // Call your refresh token endpoint
        const response = await axios.post(
          `${ENV.BASE_URL}/auth/refresh-token`,
          {
            refreshToken,
          }
        );

        if (response.data?.accessToken) {
          // Store the new tokens
          localStorage.setItem("accessToken", response.data.accessToken);
          if (response.data.refreshToken) {
            localStorage.setItem("refreshToken", response.data.refreshToken);
          }

          // Update the authorization header
          userAxiosInstance.defaults.headers.common.Authorization = `Bearer ${response.data.accessToken}`;
          originalRequest.headers.Authorization = `Bearer ${response.data.accessToken}`;

          // Process any requests that were waiting for the token refresh
          processQueue(null, response.data.accessToken);

          // Retry the original request
          return userAxiosInstance(originalRequest);
        } else {
          // Refresh token request succeeded but no token was returned
          processQueue(error, null);
          // Logout the user
          localStorage.removeItem("user");
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
          window.dispatchEvent(new Event("auth-state-changed"));
        }
      } catch (refreshError) {
        // Refresh token request failed
        processQueue(refreshError, null);
        // Logout the user
        localStorage.removeItem("user");
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        window.dispatchEvent(new Event("auth-state-changed"));
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default userAxiosInstance;
