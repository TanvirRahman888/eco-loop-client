
import type { Metadata } from "next";

import {
  AdminDashboard,
} from "@/components/dashboard/admin/admin-dashboard";

// =====================================
// Administrator Dashboard Metadata
// =====================================

export const metadata: Metadata = {
  title: "Administrator Overview",

  description:
    "Monitor and manage EcoLoop platform operations.",

  robots: {
    index: false,
    follow: false,
  },
};

// =====================================
// Administrator Dashboard Page
// =====================================

export default function AdminDashboardPage() {
  return <AdminDashboard />;
}
