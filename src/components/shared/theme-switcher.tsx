
"use client";

import { useSyncExternalStore } from "react";

import {
  Moon,
  Sun,
} from "lucide-react";

import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

// =====================================
// Hydration State
// =====================================

function subscribe() {
  return () => {};
}

function getClientSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
}

// =====================================
// Theme Switcher
// =====================================

export function ThemeSwitcher() {
  const mounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  const { theme, setTheme } = useTheme();

  const isDark = theme === "dark";

  const nextTheme = isDark ? "light" : "dark";

  const label = isDark
    ? "Switch to Light Mode"
    : "Switch to Dark Mode";

  // =====================================
  // Hydration-safe Placeholder
  // =====================================

  if (!mounted) {
    return (
      <Button
        type="button"
        variant="outline"
        size="icon-lg"
        className="size-11 shrink-0"
        aria-label="Loading appearance settings"
        disabled
      >
        <Moon
          aria-hidden="true"
          className="size-5"
        />
      </Button>
    );
  }

  // =====================================
  // Theme Toggle
  // =====================================

  return (
    <Button
      type="button"
      variant="outline"
      size="icon-lg"
      className="size-11 shrink-0"
      aria-label={label}
      title={label}
      onClick={() => setTheme(nextTheme)}
    >
      {isDark ? (
        <Sun
          aria-hidden="true"
          className="size-5"
        />
      ) : (
        <Moon
          aria-hidden="true"
          className="size-5"
        />
      )}
    </Button>
  );
}
