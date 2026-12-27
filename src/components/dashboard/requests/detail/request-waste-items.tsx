import {
  Package,
  Recycle,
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
  formatNumber,
  formatCurrency,
  formatWeight,
} from "@/lib/formatters";

import type {
  WasteItem,
} from "@/types/collection-request";

// =====================================
// Request Waste Items Properties
// =====================================

interface RequestWasteItemsProps {
  items: readonly WasteItem[];
}

// =====================================
// Request Waste Items
// =====================================

export function RequestWasteItems({
  items,
}: RequestWasteItemsProps) {
  return (
    <RequestDetailSection
      id="request-waste-items-heading"
      title="Waste information"
      description={`${formatNumber(items.length)} waste categories in this request`}
      icon={<Package />}
    >
      {items.length === 0 ? (
        <p className="rounded-xl border border-dashed p-5 text-center text-sm text-muted-foreground">
          No waste item information is available.
        </p>
      ) : (
        <div className="space-y-5">
          {items.map((item, index) => (
            <article
              key={item._id}
              className="min-w-0 space-y-5 rounded-xl border bg-background p-4 sm:p-5"
            >
              {/* Waste Item Heading */}

              <div className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Recycle
                    className="size-5"
                    aria-hidden="true"
                  />
                </div>

                <div className="min-w-0 space-y-1">
                  <p className="text-xs text-muted-foreground">
                    Waste item {index + 1}
                  </p>

                  <h3 className="wrap-break-word font-bold">
                    {item.categoryName}
                  </h3>
                </div>
              </div>

              {/* Weight And Fee Details */}

              <dl className="grid grid-cols-2 gap-5 rounded-xl bg-muted/30 p-4">

                <RequestDetailField
                  label="Collection rate / kg"
                  value={formatCurrency(
                    item.pricePerKg
                  )}
                />

                <RequestDetailField
                  label="Estimated weight"
                  value={formatWeight(
                    item.estimatedWeight
                  )}
                />

                <RequestDetailField
                  label="Actual weight"
                  value={
                    item.actualWeight !== null
                      ? formatWeight(
                          item.actualWeight
                        )
                      : "Not recorded"
                  }
                />

                <RequestDetailField
                  label="Estimated fee"
                  value={formatCurrency(
                    item.estimatedFee
                  )}
                />

                <RequestDetailField
                  label="Final fee"
                  value={
                    item.finalFee !== null
                      ? formatCurrency(
                          item.finalFee
                        )
                      : "Pending"
                  }
                />

              </dl>

              {/* Waste Description */}

              {item.description?.trim() && (
                <dl>
                  <RequestDetailField
                    label="Waste description"
                    value={item.description}
                  />
                </dl>
              )}

              {/* Waste Photograph */}

              <div className="space-y-3 border-t pt-4">
                <h4 className="text-sm font-semibold">
                  Waste photograph
                </h4>

                <RequestImagePreview
                  src={item.wasteImage}
                  alt={`${item.categoryName} waste photograph`}
                  emptyMessage="No waste photograph provided"
                />
              </div>

            </article>
          ))}
        </div>
      )}
    </RequestDetailSection>
  );
}