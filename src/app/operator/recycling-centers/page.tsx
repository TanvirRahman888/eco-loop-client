import type { Metadata } from "next";

import {
  OperatorRecyclingCenters,
} from "@/components/dashboard/operator/recycling-centers/operator-recycling-centers";

// =====================================
// Recycling Center Page Metadata
// =====================================

export const metadata: Metadata = {
  title: "Recycling Centers",

  description:
    "Explore active EcoLoop recycling centers and their accepted waste categories.",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Operator Recycling Centers Page
// =====================================

export default function OperatorRecyclingCentersPage() {
  return (
    <OperatorRecyclingCenters />
  );
}