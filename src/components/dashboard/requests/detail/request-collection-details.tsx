import {
  Truck,
} from "lucide-react";

import {
  RequestDetailSection,
} from "@/components/dashboard/requests/detail/request-detail-section";

import {
  RequestDetailField,
} from "@/components/dashboard/requests/detail/request-detail-field";

import {
  RequestImagePreview,
} from "@/components/dashboard/requests/detail/request-image-preview";

import {
  formatDateTime,
  formatWeight,
} from "@/lib/formatters";

import type {
  CollectionRequest,
} from "@/types/collection-request";

// =====================================
// Collection Details Properties
// =====================================

interface RequestCollectionDetailsProps {
  request: CollectionRequest;
}

// =====================================
// Request Collection Details
// =====================================

export function RequestCollectionDetails({
  request,
}: RequestCollectionDetailsProps) {
  const collection =
    request.collectionDetails;

  return (
    <RequestDetailSection
      id="request-collection-heading"
      title="Collection details"
      description="Recorded waste collection information"
      icon={<Truck />}
    >
      {!collection.collectedAt ? (
        <div className="rounded-xl border border-dashed bg-muted/30 p-5">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Waste collection has not
            been recorded for this request.
          </p>
        </div>
      ) : (
        <div className="space-y-5">

          {/* Collection Metrics */}

          <dl className="grid gap-4 rounded-xl bg-muted/30 p-4 sm:grid-cols-2">
            <RequestDetailField
              label="Collected at"
              value={formatDateTime(
                collection.collectedAt
              )}
            />

            <RequestDetailField
              label="Total actual weight"
              value={formatWeight(
                request.pricing.totalActualWeight
              )}
            />

            <RequestDetailField
              label="Collection notes"
              value={
                collection.notes ||
                "No collection notes recorded"
              }
              className="sm:col-span-2"
            />
          </dl>

          {/* Collection Proof */}

          <div className="space-y-3">
            <h3 className="text-sm font-semibold">
              Collection proof
            </h3>

            <RequestImagePreview
              src={collection.proofImage}
              alt="Recorded waste collection proof"
              emptyMessage="No collection proof photograph provided"
            />
          </div>

        </div>
      )}
    </RequestDetailSection>
  );
}