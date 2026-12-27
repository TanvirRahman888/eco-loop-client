
import type { Metadata } from "next";

import {
  AdminRequests,
} from "@/components/dashboard/admin/requests/admin-requests";

// =====================================
// Administrator Requests Metadata
// =====================================

export const metadata: Metadata = {
  title: "Collection Request Management",

  description:
    "Review and manage EcoLoop collection requests, operator assignments, and collection operations.",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Administrator Collection Requests Page
// =====================================

export default function AdminRequestsPage() {
  return <AdminRequests />;
}
