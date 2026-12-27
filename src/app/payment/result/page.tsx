
import type { Metadata } from "next";

import { Suspense } from "react";

import {
  PaymentResult,
} from "@/components/payment/result/payment-result";

import {
  PaymentResultSkeleton,
} from "@/components/payment/result/payment-result-skeleton";

// =====================================
// Payment Result Metadata
// =====================================

export const metadata: Metadata = {
  title: "Payment Result",

  description:
    "Review the server-recorded status of your EcoLoop collection payment.",

  robots: {
    index: false,

    follow: false,
  },

  referrer: "no-referrer",
};

// =====================================
// Payment Result Page
// =====================================

export default function PaymentResultPage() {
  return (
    <Suspense
      fallback={
        <PaymentResultSkeleton />
      }
    >
      <PaymentResult />
    </Suspense>
  );
}
