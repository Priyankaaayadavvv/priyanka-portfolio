"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { ThemeMode } from "@/types/portfolio";

const THEME_EVENT = "portfolio-theme-change";

function getThemeSnapshot(): ThemeMode {
  if (typeof document === "undefined") return "light";
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getServerSnapshot(): ThemeMode {
  return "light";
}

function subscribeTheme(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (event.key === "theme") {
      if (event.newValue === "dark" || event.newValue === "light") {
        document.documentElement.dataset.theme = event.newValue;
      }
      callback();
    }
  };
  const handleCustom = () => callback();
  window.addEventListener("storage", handleStorage);
  window.addEventListener(THEME_EVENT, handleCustom);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(THEME_EVENT, handleCustom);
  };
}

/**
 * Hydration-safe theme state synced with documentElement[data-theme] and localStorage.
 */
export function useTheme() {
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerSnapshot);

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    const root = document.documentElement;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!prefersReduced) {
      root.classList.add("theme-transitioning");
      window.setTimeout(() => {
        root.classList.remove("theme-transitioning");
      }, 480);
    }

    root.dataset.theme = nextTheme;
    try {
      localStorage.setItem("theme", nextTheme);
    } catch {
      // Ignore storage access errors in restricted browser contexts.
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const toggleTheme = useCallback(() => {
    const current = getThemeSnapshot();
    setTheme(current === "dark" ? "light" : "dark");
  }, [setTheme]);

  return { theme, isDark: theme === "dark", setTheme, toggleTheme };
}
