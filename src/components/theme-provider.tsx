"use client";

import type React from "react"; // Removed useEffect
import { createContext, useContext, useState } from "react";

type Theme = "light"; // Removed dark and system options

interface ThemeProviderProps {
  children: React.ReactNode;
}

const ThemeContext = createContext<{
  theme: Theme;
  setTheme: (theme: Theme) => void;
}>({
  theme: "light",
  setTheme: () => null,
});

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme] = useState<Theme>("light"); // Always light theme

  return (
    <ThemeContext.Provider value={{ theme, setTheme: () => null }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
