
import type { Metadata } from "next";

import {
  AdminRecyclingCenters,
} from "@/components/dashboard/admin/resources/recycling-centers/admin-recycling-centers";

// =====================================
// Recycling Center Management Metadata
// =====================================

export const metadata: Metadata = {
  title: "Recycling Center Management",

  description:
    "Manage EcoLoop recycling facilities, accepted waste categories and operational availability.",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Administrator Recycling Centers Page
// =====================================

export default function AdminRecyclingCentersPage() {
  return <AdminRecyclingCenters />;
}
