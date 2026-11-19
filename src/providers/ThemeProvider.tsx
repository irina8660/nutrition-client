"use client";

import { useEffect, type ReactNode } from "react";
import { useUiStore } from "@/store/uiStore";

type ThemeProviderProps = {
  children: ReactNode;
};

/** Вешает data-theme на <html> — от этого CSS берёт light или dark таблицу. */
export function ThemeProvider({ children }: ThemeProviderProps) {
  const theme = useUiStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return children;
}
