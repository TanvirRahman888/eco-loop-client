
import type { Metadata } from "next";

import {
  AdminWasteCategories,
} from "@/components/dashboard/admin/resources/waste-categories/admin-waste-categories";

// =====================================
// Waste Category Management Metadata
// =====================================

export const metadata: Metadata = {
  title: "Waste Category Management",

  description:
    "Manage EcoLoop waste classifications, accepted materials and collection pricing.",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Administrator Waste Categories Page
// =====================================

export default function AdminWasteCategoriesPage() {
  return <AdminWasteCategories />;
}
