
import type { Metadata } from "next";

import {
  Suspense,
  type ReactNode,
} from "react";

import {
  DashboardShell,
} from "@/components/dashboard/dashboard-shell";

import {
  DashboardLayoutSkeleton,
} from "@/components/dashboard/dashboard-layout-skeleton";

// =====================================
// Operator Dashboard Metadata
// =====================================

export const metadata: Metadata = {
  title: "Operator Dashboard",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Operator Dashboard Layout
// =====================================

export default function OperatorLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense
      fallback={<DashboardLayoutSkeleton />}
    >
      <DashboardShell role="operator">
        {children}
      </DashboardShell>
    </Suspense>
  );
}
