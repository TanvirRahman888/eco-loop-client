import type { Metadata } from "next";

import { Suspense } from "react";

import {
  CustomerRequestDetail,
} from "@/components/dashboard/customer/requests/customer-request-detail";

import {
  RequestDetailSkeleton,
} from "@/components/dashboard/requests/detail/request-detail-skeleton";

// =====================================
// Page Metadata
// =====================================

export const metadata: Metadata = {
  title: "Collection Request Details",

  description:
    "View collection information and track your EcoLoop request.",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Dynamic Route Properties
// =====================================

interface CustomerRequestDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

// =====================================
// Resolve Dynamic Request Parameters
// =====================================

async function RequestDetailContent({
  params,
}: CustomerRequestDetailPageProps) {
  const { id } = await params;

  return (
    <CustomerRequestDetail id={id} />
  );
}

// =====================================
// Customer Request Detail Page
// =====================================

export default function CustomerRequestDetailPage({
  params,
}: CustomerRequestDetailPageProps) {
  return (
    <Suspense
      fallback={<RequestDetailSkeleton />}
    >
      <RequestDetailContent
        params={params}
      />
    </Suspense>
  );
}