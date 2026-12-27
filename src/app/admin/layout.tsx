

import type { Metadata } from "next";

import type { ReactNode } from "react";

import {
  DashboardShell,
} from "@/components/dashboard/dashboard-shell";

// =====================================
// Administrator Metadata
// =====================================

export const metadata: Metadata = {
  title: "Administrator Dashboard",

  robots: {
    index: false,
    follow: false,
  },
};

// =====================================
// Administrator Layout
// =====================================

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <DashboardShell role="admin">
      {children}
    </DashboardShell>
  );
}
