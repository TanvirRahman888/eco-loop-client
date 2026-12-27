import {
  Recycle,
  Leaf,
  Trash2,
} from "lucide-react";

import {
  RequestDetailSection,
} from "@/components/dashboard/requests/detail/request-detail-section";

import {
  RequestDetailField,
} from "@/components/dashboard/requests/detail/request-detail-field";

import {
  StatusBadge,
} from "@/components/shared/status-badge";

import {
  StatCard,
} from "@/components/shared/stat-card";

import {
  formatWeight,
  formatDateTime,
} from "@/lib/formatters";

import type {
  CollectionRequest,
} from "@/types/collection-request";

// =====================================
// Recycling Details Properties
// =====================================

interface RequestRecyclingDetailsProps {
  request: CollectionRequest;
}

// =====================================
// Request Recycling Details
// =====================================

export function RequestRecyclingDetails({
  request,
}: RequestRecyclingDetailsProps) {
  const processedItems =
    request.items.filter(
      (item) =>
        item.recycling.status === "PROCESSED"
    );

  const totalRecyclableWeight =
    processedItems.reduce(
      (sum, item) =>
        sum +
        item.recycling.recyclableWeight,
      0
    );

  const totalNonRecyclableWeight =
    processedItems.reduce(
      (sum, item) =>
        sum +
        item.recycling.nonRecyclableWeight,
      0
    );

  return (
    <RequestDetailSection
      id="request-recycling-heading"
      title="Recycling information"
      description="Recorded recycling and waste processing results"
      icon={<Recycle />}
    >
      {/* Overall Processing Status */}

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-muted/40 p-4">
        <span className="text-sm font-medium">
          Processing status
        </span>

        <StatusBadge
          kind="processing"
          status={request.processingStatus}
        />
      </div>

      {/* Pending Processing */}

      {processedItems.length === 0 ? (
        <div className="rounded-xl border border-dashed p-5 text-center">
          <Recycle
            className="mx-auto mb-3 size-8 text-muted-foreground"
            aria-hidden="true"
          />

          <p className="text-sm font-medium">
            Recycling results not recorded
          </p>

          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            Processing results will appear
            when waste recycling information
            becomes available.
          </p>
        </div>
      ) : (
        <>
          {/* Environmental Summary */}

          <div className="grid gap-4 sm:grid-cols-2">
            <StatCard
              title="Recyclable Waste"
              value={formatWeight(
                totalRecyclableWeight
              )}
              description="Recorded recyclable materials"
              icon={<Leaf />}
              tone="success"
            />

            <StatCard
              title="Non-Recyclable Waste"
              value={formatWeight(
                totalNonRecyclableWeight
              )}
              description="Recorded non-recyclable materials"
              icon={<Trash2 />}
              tone="warning"
            />
          </div>

          {/* Individual Processing Results */}

          <div className="space-y-4">
            {processedItems.map((item) => {
              const recycling =
                item.recycling;

              return (
                <article
                  key={item._id}
                  className="space-y-4 rounded-xl border bg-background p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="wrap-break-word font-semibold">
                      {item.categoryName}
                    </h3>

                    <StatusBadge
                      kind="processing"
                      status={recycling.status}
                    />
                  </div>

                  <dl className="grid gap-4 sm:grid-cols-2">
                    <RequestDetailField
                      label="Recyclable weight"
                      value={formatWeight(
                        recycling.recyclableWeight
                      )}
                    />

                    <RequestDetailField
                      label="Non-recyclable weight"
                      value={formatWeight(
                        recycling.nonRecyclableWeight
                      )}
                    />

                    <RequestDetailField
                      label="Recycling center"
                      value={
                        recycling.recyclingCenterName ||
                        "Not specified"
                      }
                    />

                    <RequestDetailField
                      label="Processed at"
                      value={formatDateTime(
                        recycling.processedAt
                      )}
                    />

                    <RequestDetailField
                      label="Processing notes"
                      value={
                        recycling.notes ||
                        "No processing notes recorded"
                      }
                      className="sm:col-span-2"
                    />
                  </dl>
                </article>
              );
            })}
          </div>
        </>
      )}
    </RequestDetailSection>
  );
}