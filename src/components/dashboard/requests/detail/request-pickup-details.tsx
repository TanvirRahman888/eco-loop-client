import {
  MapPin,
  CalendarCheck,
  CalendarDays,
} from "lucide-react";

import {
  RequestDetailSection,
} from "@/components/dashboard/requests/detail/request-detail-section";

import {
  RequestDetailField,
} from "@/components/dashboard/requests/detail/request-detail-field";

import {
  formatDate,
  formatDateTime,
} from "@/lib/formatters";

import {
  formatPickupTimeSlot,
  hasConfirmedPickup,
} from "@/lib/collection/collection-detail";

import type {
  CollectionRequest,
} from "@/types/collection-request";

// =====================================
// Pickup Details Properties
// =====================================

interface RequestPickupDetailsProps {
  request: CollectionRequest;
}

// =====================================
// Pickup And Schedule Information
// =====================================

export function RequestPickupDetails({
  request,
}: RequestPickupDetailsProps) {
  const {
    pickup,
    schedule,
  } = request;

  const confirmed =
    hasConfirmedPickup(request);

  return (
    <RequestDetailSection
      id="request-pickup-heading"
      title="Pickup information"
      description="Collection location and scheduling details"
      icon={<MapPin />}
    >
      {/* Pickup Address */}

      <dl className="grid gap-5 sm:grid-cols-2">
        <RequestDetailField
          label="Service area"
          value={pickup.areaName}
        />

        <RequestDetailField
          label="City"
          value={pickup.city}
        />

        <RequestDetailField
          label="Pickup address"
          value={pickup.address}
          className="sm:col-span-2"
        />

        <RequestDetailField
          label="Additional instructions"
          value={
            pickup.instructions ||
            "No additional instructions"
          }
          className="sm:col-span-2"
        />
      </dl>

      {/* Preferred Schedule */}

      <div className="space-y-4 rounded-xl border p-4">
        <div className="flex items-center gap-2">
          <CalendarDays
            className="size-4 text-primary"
            aria-hidden="true"
          />

          <h3 className="text-sm font-semibold">
            Preferred schedule
          </h3>
        </div>

        <dl className="grid gap-4 sm:grid-cols-2">
          <RequestDetailField
            label="Preferred pickup date"
            value={formatDate(
              pickup.preferredDate
            )}
          />

          <RequestDetailField
            label="Preferred time slot"
            value={formatPickupTimeSlot(
              pickup.preferredTimeSlot
            )}
          />
        </dl>
      </div>

      {/* Confirmed Schedule */}

      <div
        className={
          confirmed
            ? "space-y-4 rounded-xl border border-primary/20 bg-primary/5 p-4"
            : "space-y-4 rounded-xl border border-dashed bg-muted/30 p-4"
        }
      >
        <div className="flex items-center gap-2">
          <CalendarCheck
            className="size-4 text-primary"
            aria-hidden="true"
          />

          <h3 className="text-sm font-semibold">
            Confirmed schedule
          </h3>
        </div>

        {confirmed ? (
          <dl className="grid gap-4 sm:grid-cols-2">
            <RequestDetailField
              label="Confirmed pickup date"
              value={formatDate(
                schedule.confirmedDate
              )}
            />

            <RequestDetailField
              label="Confirmed time slot"
              value={formatPickupTimeSlot(
                schedule.confirmedTimeSlot
              )}
            />

            <RequestDetailField
              label="Schedule recorded at"
              value={formatDateTime(
                schedule.scheduledAt
              )}
              className="sm:col-span-2"
            />
          </dl>
        ) : (
          <p className="text-sm leading-relaxed text-muted-foreground">
            A confirmed pickup schedule
            has not been recorded.
          </p>
        )}
      </div>

      <p className="text-xs text-muted-foreground">
        All pickup schedules are displayed
        in Bangladesh Standard Time.
      </p>
    </RequestDetailSection>
  );
}