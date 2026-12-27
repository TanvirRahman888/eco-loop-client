import type { Metadata } from "next";

import {
  CustomerRequests,
} from "@/components/dashboard/customer/requests/customer-requests";

// =====================================
// Page Metadata
// =====================================

export const metadata: Metadata = {
  title: "My Collection Requests",

  description:
    "View and manage your EcoLoop waste collection requests.",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Customer Collection Requests Page
// =====================================

export default function CustomerRequestsPage() {
  return <CustomerRequests />;
}