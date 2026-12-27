
import type { Metadata } from "next";

import {
  CustomerPayments,
} from "@/components/dashboard/customer/payments/customer-payments";

// =====================================
// Customer Payment Metadata
// =====================================

export const metadata: Metadata = {
  title: "My Payments",

  description:
    "Review your EcoLoop collection payments, transaction history and verified payment outcomes.",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Customer Payments Page
// =====================================

export default function CustomerPaymentsPage() {
  return <CustomerPayments />;
}
