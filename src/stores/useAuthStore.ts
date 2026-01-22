"use client";

import { create } from "zustand";

export type User = {
  id: string;
  name: string;
  email: string;
  avatar?: string;
};

interface AuthState {
  user: User | null;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
  checkAuth: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => {
  // Initialize auth check
  const initializeAuth = () => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        set({ user: JSON.parse(storedUser), isLoading: false });
      } else {
        set({ isLoading: false });
      }
    } catch (error) {
      console.error("Error checking authentication:", error);
      set({ isLoading: false });
    }
  };

  // Storage event handler
  const handleStorageChange = (e: StorageEvent) => {
    if (e.key === "user") {
      if (e.newValue) {
        set({ user: JSON.parse(e.newValue) });
      } else {
        set({ user: null });
      }
    }
  };

  // Auth change event handler
  const handleAuthChange = () => {
    get().checkAuth();
  };

  // Set up event listeners
  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("auth-state-changed", handleAuthChange);
    initializeAuth();
  }

  return {
    user: null,
    isLoading: true,
    setUser: (user) => set({ user }),
    setLoading: (isLoading) => set({ isLoading }),
    checkAuth: () => {
      try {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
          set({ user: JSON.parse(storedUser) });
        } else {
          set({ user: null });
        }
      } catch (error) {
        console.error("Error checking authentication:", error);
      } finally {
        set({ isLoading: false });
      }
    },
    logout: () => {
      localStorage.removeItem("user");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      set({ user: null });
      window.dispatchEvent(new Event("auth-state-changed"));
    },
  };
});
