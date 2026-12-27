
import type { Metadata } from "next";

import {
  AdminUserManagement,
} from "@/components/dashboard/admin/users/admin-user-management";

// =====================================
// Customer Management Metadata
// =====================================

export const metadata: Metadata = {
  title: "Customer Management",

  description:
    "Manage EcoLoop customer accounts and monitor account availability.",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Administrator Customer Management Page
// =====================================

export default function AdminUsersPage() {
  return (
    <AdminUserManagement
      role="customer"
    />
  );
}
