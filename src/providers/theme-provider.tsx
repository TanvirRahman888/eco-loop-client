
"use client";

import type { ReactNode } from "react";

import {
  ThemeProvider as NextThemesProvider,
} from "next-themes";

// =====================================
// Theme Provider Props
// =====================================

interface ThemeProviderProps {
  children: ReactNode;
}

// =====================================
// Global Theme Provider
// =====================================

export function ThemeProvider({
  children,
}: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      enableColorScheme={true}
      disableTransitionOnChange={true}
      storageKey="ecoloop-theme-v2"
      themes={["light", "dark"]}
    >
      {children}
    </NextThemesProvider>
  );
}
