
import type { Metadata } from "next";

import {
  AdminPayments,
} from "@/components/dashboard/admin/payments/admin-payments";

// =====================================
// Payment Management Metadata
// =====================================

export const metadata: Metadata = {
  title: "Payment Management",

  description:
    "Monitor EcoLoop payment transactions, verification status and payment gateway information.",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Administrator Payments Page
// =====================================

export default function AdminPaymentsPage() {
  return <AdminPayments />;
}
