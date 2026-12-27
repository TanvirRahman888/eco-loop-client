
import type { Metadata } from "next";

import { Suspense } from "react";

import {
  AdminRequestDetail,
} from "@/components/dashboard/admin/requests/admin-request-detail";

import {
  RequestDetailSkeleton,
} from "@/components/dashboard/requests/detail/request-detail-skeleton";

// =====================================
// Administrator Request Detail Metadata
// =====================================

export const metadata: Metadata = {
  title: "Collection Request Details",

  description:
    "Review EcoLoop collection request information and manage administrative collection operations.",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Dynamic Request Detail Properties
// =====================================

interface AdminRequestDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

// =====================================
// Resolve Dynamic Route Parameters
// =====================================

async function RequestDetailContent({
  params,
}: AdminRequestDetailPageProps) {
  const { id } = await params;

  return (
    <AdminRequestDetail id={id} />
  );
}

// =====================================
// Administrator Request Detail Page
// =====================================

export default function AdminRequestDetailPage({
  params,
}: AdminRequestDetailPageProps) {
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
