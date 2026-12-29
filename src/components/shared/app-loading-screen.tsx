
import {
  Leaf,
} from "lucide-react";

import { BRAND } from "@/config/brand";

import { cn } from "@/lib/utils";

// =====================================
// Application Loading Properties
// =====================================

interface AppLoadingScreenProps {
  title?: string;

  description?: string;

  fullScreen?: boolean;

  className?: string;
}

// =====================================
// Branded Application Loading Screen
// =====================================

export function AppLoadingScreen({
  title = "Preparing your experience...",

  description = "Smart Waste Management",

  fullScreen = true,

  className,
}: AppLoadingScreenProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={cn(
        "flex w-full flex-col",
        "items-center justify-center",
        "bg-background px-6 py-16",
        "text-center",

        fullScreen
          ? "min-h-svh"
          : "min-h-80",

        className,
      )}
    >
      {/* Loading Illustration */}

      <div
        aria-hidden="true"
        className="
          relative mb-7 flex size-32
          items-center justify-center
        "
      >
        {/* Outer Decorative Ring */}

        <div
          className="
            absolute inset-0 rounded-full
            border border-primary/10
            bg-primary/5
          "
        />

        {/* Inner Decorative Ring */}

        <div
          className="
            absolute inset-3 rounded-full
            border border-primary/10
            bg-primary/5
          "
        />

        {/* Loading Spinner */}

        <div
          className="
            absolute inset-0 rounded-full
            border-2 border-transparent
            border-t-primary
            motion-safe:animate-spin
          "
        />

        {/* EcoLoop Logo */}

        <div
          className="
            relative flex size-16
            items-center justify-center
            rounded-2xl bg-primary
            text-primary-foreground
            shadow-lg shadow-primary/15
          "
        >
          <Leaf className="size-8" />
        </div>
      </div>

      {/* Brand Name */}

      <p
        className="
          text-3xl font-bold
          tracking-tight text-foreground
        "
      >
        {BRAND.name}
      </p>

      {/* Loading Message */}

      <p
        className="
          mt-3 text-sm font-medium
          text-muted-foreground
        "
      >
        {title}
      </p>

      {/* Indeterminate Loading Indicator */}

      <div
        aria-hidden="true"
        className="
          mt-6 h-1 w-40 overflow-hidden
          rounded-full bg-primary/10
        "
      >
        <div
          className="
            h-full w-2/5 rounded-full
            bg-primary
            motion-safe:animate-pulse
          "
        />
      </div>

      {/* Application Description */}

      <p
        className="
          mt-6 text-xs
          text-muted-foreground
        "
      >
        {description}
      </p>
    </div>
  );
}
