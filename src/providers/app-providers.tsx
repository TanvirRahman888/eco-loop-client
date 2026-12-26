
"use client";

import type { ReactNode } from "react";

import { MotionConfig } from "motion/react";

import { ThemeProvider } from "@/providers/theme-provider";

import { TooltipProvider } from "@/components/ui/tooltip";

import { AppToaster } from "@/components/shared/app-toaster";

// =====================================
// Application Providers Props
// =====================================

interface AppProvidersProps {
  children: ReactNode;
}

// =====================================
// Application Providers
// =====================================

export function AppProviders({
  children,
}: AppProvidersProps) {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <TooltipProvider delayDuration={300}>
          {children}

          <AppToaster />
        </TooltipProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}
