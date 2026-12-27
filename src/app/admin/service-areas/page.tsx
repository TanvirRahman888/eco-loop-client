
import type { Metadata } from "next";

import {
  AdminServiceAreas,
} from "@/components/dashboard/admin/resources/service-areas/admin-service-areas";

// =====================================
// Service Area Management Metadata
// =====================================

export const metadata: Metadata = {
  title: "Service Area Management",

  description:
    "Manage EcoLoop collection service coverage and operational availability.",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Administrator Service Areas Page
// =====================================

export default function AdminServiceAreasPage() {
  return <AdminServiceAreas />;
}
