
"use client";

import type { ReactNode } from "react";

import { MotionConfig } from "motion/react";

import {
  ThemeProvider,
} from "@/providers/theme-provider";

import {
  QueryProvider,
} from "@/providers/query-provider";

import {
  AuthProvider,
} from "@/providers/auth-provider";

import {
  TooltipProvider,
} from "@/components/ui/tooltip";

import {
  AppToaster,
} from "@/components/shared/app-toaster";

// =====================================
// Application Provider Properties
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
      <QueryProvider>
        <AuthProvider>
          <MotionConfig reducedMotion="user">
            <TooltipProvider delayDuration={300}>
              {children}

              <AppToaster />
            </TooltipProvider>
          </MotionConfig>
        </AuthProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}
