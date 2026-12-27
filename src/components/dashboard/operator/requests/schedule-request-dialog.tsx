
"use client";

import { useState } from "react";

import {
  CalendarDays,
  Clock,
  Info,
} from "lucide-react";

import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  OperatorActionDialog,
} from "@/components/dashboard/operator/requests/operator-action-dialog";

import {
  PICKUP_TIME_SLOTS,
} from "@/lib/collection/collection-constants";

import {
  getPickupDateRange,
  getAvailablePickupSlots,
} from "@/lib/collection/collection-date";

import {
  createSchedulePickupForm,
  type SchedulePickupFormValue,
} from "@/lib/collection/operator-collection";

import {
  scheduleCollectionRequestSchema,
} from "@/lib/validations/operator-collection.validation";

import {
  formatDate,
} from "@/lib/formatters";

import {
  formatPickupTimeSlot,
} from "@/lib/collection/collection-detail";

import type {
  CollectionRequest,
  ScheduleCollectionRequestInput,
} from "@/types/collection-request";

// =====================================
// Scheduling Dialog Properties
// =====================================

interface ScheduleRequestDialogProps {
  request: CollectionRequest;

  disabled?: boolean;

  onConfirm: (
    input: ScheduleCollectionRequestInput
  ) => Promise<void>;

  onFailure?: () => void;
}

// =====================================
// Pickup Scheduling Dialog
// =====================================

export function ScheduleRequestDialog({
  request,
  disabled = false,
  onConfirm,
  onFailure,
}: ScheduleRequestDialogProps) {
  const [form, setForm] =
    useState<SchedulePickupFormValue>(
      () => createSchedulePickupForm(
        request
      )
    );

  const [error, setError] =
    useState("");

  const range =
    getPickupDateRange();

  const availableSlots =
    form.confirmedDate
      ? getAvailablePickupSlots(
          form.confirmedDate
        )
      : [];

  // ===================================
  // Reset Scheduling Form
  // ===================================

  function resetForm() {
    setForm(
      createSchedulePickupForm(
        request
      )
    );

    setError("");
  }

  // ===================================
  // Validate And Schedule Pickup
  // ===================================

  async function handleConfirm() {
    setError("");

    if (
      !form.confirmedDate ||
      !form.confirmedTimeSlot
    ) {
      const message =
        "Select a pickup date and time slot.";

      setError(message);

      throw new Error(message);
    }

    const result =
      scheduleCollectionRequestSchema.safeParse(
        form
      );

    if (!result.success) {
      const message =
        result.error.issues[0]?.message ??
        "Provide a valid pickup schedule.";

      setError(message);

      throw new Error(message);
    }

    await onConfirm(result.data);
  }

  return (
    <OperatorActionDialog
      title="Schedule waste pickup"
      description={`Confirm the pickup schedule for request ${request.requestNumber}.`}
      triggerText="Schedule Pickup"
      confirmText="Confirm Schedule"
      pendingText="Scheduling..."
      icon={
        <CalendarDays
          className="size-4"
          aria-hidden="true"
        />
      }
      disabled={disabled}
      onOpen={resetForm}
      onClose={resetForm}
      onConfirm={handleConfirm}
      onFailure={onFailure}
    >
      {(isPending) => (
        <div className="space-y-5">

          {/* Customer Preferred Schedule */}

          <div className="space-y-3 rounded-xl border bg-muted/30 p-4">
            <h3 className="text-sm font-semibold">
              Customer preferred schedule
            </h3>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-2">
                <CalendarDays
                  className="mt-0.5 size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />

                <div>
                  <p className="text-xs text-muted-foreground">
                    Preferred date
                  </p>

                  <p className="text-sm font-medium">
                    {formatDate(
                      request.pickup.preferredDate
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Clock
                  className="mt-0.5 size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />

                <div>
                  <p className="text-xs text-muted-foreground">
                    Preferred time
                  </p>

                  <p className="text-sm font-medium">
                    {formatPickupTimeSlot(
                      request.pickup.preferredTimeSlot
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Confirmed Pickup Date */}

          <div className="space-y-2">
            <Label htmlFor="operator-confirmed-date">
              Confirmed pickup date *
            </Label>

            <Input
              id="operator-confirmed-date"
              type="date"
              value={form.confirmedDate}
              min={range.min}
              max={range.max}
              disabled={isPending}
              aria-invalid={Boolean(error)}
              onChange={(event) => {
                setForm({
                  confirmedDate:
                    event.target.value,

                  confirmedTimeSlot: "",
                });

                setError("");
              }}
            />
          </div>

          {/* Confirmed Time Slot */}

          <div className="space-y-2">
            <Label htmlFor="operator-confirmed-slot">
              Confirmed pickup time *
            </Label>

            <Select
              value={form.confirmedTimeSlot}
              disabled={
                isPending ||
                !form.confirmedDate ||
                availableSlots.length === 0
              }
              onValueChange={(value) => {
                const option =
                  PICKUP_TIME_SLOTS.find(
                    (slot) =>
                      slot.value === value
                  );

                if (!option) {
                  return;
                }

                setForm((previous) => ({
                  ...previous,

                  confirmedTimeSlot:
                    option.value,
                }));

                setError("");
              }}
            >
              <SelectTrigger
                id="operator-confirmed-slot"
                className="w-full"
              >
                <SelectValue placeholder="Select a pickup time" />
              </SelectTrigger>

              <SelectContent>
                {availableSlots.map(
                  (slot) => (
                    <SelectItem
                      key={slot.value}
                      value={slot.value}
                    >
                      {slot.label}
                    </SelectItem>
                  )
                )}
              </SelectContent>
            </Select>

            {form.confirmedDate &&
              availableSlots.length === 0 && (
                <p className="text-xs text-warning">
                  No available time slots
                  for this date. Select
                  another pickup date.
                </p>
              )}
          </div>

          {/* Scheduling Information */}

          <div className="flex items-start gap-3 rounded-xl bg-muted/40 p-4">
            <Info
              className="mt-0.5 size-4 shrink-0 text-primary"
              aria-hidden="true"
            />

            <p className="text-xs leading-relaxed text-muted-foreground">
              Pickup times use Bangladesh
              Standard Time. The customer
              will receive a notification
              after the schedule has
              been confirmed.
            </p>
          </div>

          {error && (
            <p
              role="alert"
              className="text-sm text-destructive"
            >
              {error}
            </p>
          )}

        </div>
      )}
    </OperatorActionDialog>
  );
}
