
import type { Metadata } from "next";

import {
  AdminUserManagement,
} from "@/components/dashboard/admin/users/admin-user-management";

// =====================================
// Operator Management Metadata
// =====================================

export const metadata: Metadata = {
  title: "Operator Management",

  description:
    "Create and manage EcoLoop collection operator accounts.",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Administrator Operator Management Page
// =====================================

export default function AdminOperatorsPage() {
  return (
    <AdminUserManagement
      role="operator"
    />
  );
}
