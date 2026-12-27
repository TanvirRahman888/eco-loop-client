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
// Dashboard Metadata
// =====================================

export const metadata: Metadata = {
  title: "Customer Dashboard",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Customer Dashboard Layout
// =====================================

export default function CustomerDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense
      fallback={<DashboardLayoutSkeleton />}
    >
      <DashboardShell role="customer">
        {children}
      </DashboardShell>
    </Suspense>
  );
}