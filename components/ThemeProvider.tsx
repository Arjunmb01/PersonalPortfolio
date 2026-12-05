"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";

type Theme = "light" | "dark";
interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
let fallback: Theme = "dark";
const getTheme = (): Theme => {
  try {
    return localStorage.getItem("theme") === "light" ? "light" : "dark";
  } catch {
    return fallback;
  }
};
const subscribe = (listener: () => void) => {
  window.addEventListener("storage", listener);
  window.addEventListener("portfolio-theme-change", listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener("portfolio-theme-change", listener);
  };
};
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(
    subscribe,
    getTheme,
    () => "dark" as const,
  );
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);
  const toggleTheme = () => {
    fallback = theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("theme", fallback);
    } catch {
      /* Keep the in-memory preference when storage is unavailable. */
    }
    window.dispatchEvent(new Event("portfolio-theme-change"));
  };
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
}
