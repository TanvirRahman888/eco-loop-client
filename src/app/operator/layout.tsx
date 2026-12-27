
import type { Metadata } from "next";

import type { ReactNode } from "react";

import {
  DashboardShell,
} from "@/components/dashboard/dashboard-shell";

// =====================================
// Operator Metadata
// =====================================

export const metadata: Metadata = {
  title: "Operator Dashboard",

  robots: {
    index: false,
    follow: false,
  },
};

// =====================================
// Operator Layout
// =====================================

export default function OperatorLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <DashboardShell role="operator">
      {children}
    </DashboardShell>
  );
}
