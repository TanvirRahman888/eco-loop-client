
import type { Metadata } from "next";

import type { ReactNode } from "react";

import {
  DashboardShell,
} from "@/components/dashboard/dashboard-shell";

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
    <DashboardShell role="customer">
      {children}
    </DashboardShell>
  );
}
