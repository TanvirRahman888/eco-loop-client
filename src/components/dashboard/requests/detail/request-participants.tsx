import {
  Users,
  UserRound,
  Truck,
} from "lucide-react";

import {
  RequestDetailSection,
} from "@/components/dashboard/requests/detail/request-detail-section";

import {
  RequestDetailField,
} from "@/components/dashboard/requests/detail/request-detail-field";

import {
  formatDateTime,
} from "@/lib/formatters";

import type {
  CollectionRequest,
} from "@/types/collection-request";

// =====================================
// Participants Properties
// =====================================

interface RequestParticipantsProps {
  request: CollectionRequest;

  showCustomer?: boolean;

  showOperator?: boolean;
}

// =====================================
// Request Participants
// =====================================

export function RequestParticipants({
  request,
  showCustomer = true,
  showOperator = true,
}: RequestParticipantsProps) {
  if (!showCustomer && !showOperator) {
    return null;
  }

  return (
    <RequestDetailSection
      id="request-participants-heading"
      title="Contact information"
      description="People associated with this request"
      icon={<Users />}
    >
      {/* Customer Information */}

      {showCustomer && (
        <article className="space-y-4 rounded-xl border p-4">
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <UserRound
                className="size-5"
                aria-hidden="true"
              />
            </div>

            <div>
              <h3 className="text-sm font-semibold">
                Customer
              </h3>

              <p className="text-xs text-muted-foreground">
                Request contact details
              </p>
            </div>
          </div>

          <dl className="grid gap-4 sm:grid-cols-2">
            <RequestDetailField
              label="Customer name"
              value={request.customer.name}
            />

            <RequestDetailField
              label="Contact phone"
              value={request.customer.phone}
            />

            <RequestDetailField
              label="Email address"
              value={request.customer.email}
              className="sm:col-span-2"
            />
          </dl>
        </article>
      )}

      {/* Operator Information */}

      {showOperator && (
        <article className="space-y-4 rounded-xl border p-4">
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Truck
                className="size-5"
                aria-hidden="true"
              />
            </div>

            <div>
              <h3 className="text-sm font-semibold">
                Collection operator
              </h3>

              <p className="text-xs text-muted-foreground">
                Assigned collection personnel
              </p>
            </div>
          </div>

          {request.operatorId ? (
            <dl className="grid gap-4 sm:grid-cols-2">
              <RequestDetailField
                label="Operator name"
                value={request.operator?.name}
              />

              <RequestDetailField
                label="Contact phone"
                value={request.operator?.phone}
              />

              <RequestDetailField
                label="Email address"
                value={request.operator?.email}
                className="sm:col-span-2"
              />

              <RequestDetailField
                label="Assigned at"
                value={formatDateTime(
                  request.assignedAt
                )}
                className="sm:col-span-2"
              />
            </dl>
          ) : (
            <p className="rounded-lg bg-muted/40 p-4 text-sm text-muted-foreground">
              A collection operator has
              not been assigned.
            </p>
          )}
        </article>
      )}
    </RequestDetailSection>
  );
}