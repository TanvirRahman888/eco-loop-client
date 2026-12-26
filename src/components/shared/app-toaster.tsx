
"use client";

import type { CSSProperties } from "react";

import { useTheme } from "next-themes";

import { Toaster } from "sonner";

// =====================================
// Global Application Toaster
// =====================================

export function AppToaster() {
  const { theme } = useTheme();

  return (
    <Toaster
      theme={theme === "dark" ? "dark" : "light"}
      position="bottom-right"
      richColors
      closeButton
      duration={4000}
      visibleToasts={3}
      gap={12}
      offset={24}
      mobileOffset={16}
      containerAriaLabel="EcoLoop notifications"
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
        } as CSSProperties
      }
      toastOptions={{
        closeButtonAriaLabel: "Dismiss notification",
      }}
    />
  );
}
