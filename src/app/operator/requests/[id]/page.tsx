
import type { Metadata } from "next";

import { Suspense } from "react";

import {
  OperatorRequestDetail,
} from "@/components/dashboard/operator/requests/operator-request-detail";

import {
  RequestDetailSkeleton,
} from "@/components/dashboard/requests/detail/request-detail-skeleton";

// =====================================
// Page Metadata
// =====================================

export const metadata: Metadata = {
  title: "Assigned Request Details",

  description:
    "View assigned EcoLoop collection information and manage operational activities.",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Dynamic Route Properties
// =====================================

interface OperatorRequestDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

// =====================================
// Resolve Dynamic Request Parameters
// =====================================

async function RequestDetailContent({
  params,
}: OperatorRequestDetailPageProps) {
  const { id } = await params;

  return (
    <OperatorRequestDetail id={id} />
  );
}

// =====================================
// Operator Request Detail Page
// =====================================

export default function OperatorRequestDetailPage({
  params,
}: OperatorRequestDetailPageProps) {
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
