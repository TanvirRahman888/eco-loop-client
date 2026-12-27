
import type { Metadata } from "next";

import {
  OperatorRequests,
} from "@/components/dashboard/operator/requests/operator-requests";

// =====================================
// Page Metadata
// =====================================

export const metadata: Metadata = {
  title: "Assigned Collection Requests",

  description:
    "Manage your assigned EcoLoop waste collection requests and monitor collection progress.",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Operator Assigned Collection Requests Page
// =====================================

export default function OperatorRequestsPage() {
  return <OperatorRequests />;
}
