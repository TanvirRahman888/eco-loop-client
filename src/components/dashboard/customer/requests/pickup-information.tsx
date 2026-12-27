"use client";

import {
  useEffect,
  useState,
} from "react";

import { MapPin } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  COLLECTION_LIMITS,
  PICKUP_TIME_SLOTS,
} from "@/lib/collection/collection-constants";

import {
  getPickupDateRange,
  getAvailablePickupSlots,
} from "@/lib/collection/collection-date";

import type {
  PickupFormValue,
  CollectionFormErrors,
} from "@/lib/collection/collection-form";

import type {
  ServiceArea,
} from "@/types/service-area";

// =====================================
// Pickup Information Props
// =====================================

interface PickupInformationProps {
  pickup: PickupFormValue;

  areas: readonly ServiceArea[];

  errors: CollectionFormErrors;

  disabled?: boolean;

  onChange: (
    changes: Partial<PickupFormValue>
  ) => void;
}

// =====================================
// Pickup Information
// =====================================

export function PickupInformation({
  pickup,
  areas,
  errors,
  disabled = false,
  onChange,
}: PickupInformationProps) {
  const [now, setNow] = useState(
    () => new Date()
  );

  useEffect(() => {
    const interval =
      window.setInterval(() => {
        setNow(new Date());
      }, 30000);

    return () =>
      window.clearInterval(interval);
  }, []);

  const range =
    getPickupDateRange(now);

  const availableSlots =
    getAvailablePickupSlots(
      pickup.preferredDate,
      now
    );

  const availableSlotValues =
    availableSlots.map(
      (slot) => slot.value
    );

  const selectedArea =
    areas.find(
      (area) =>
        area._id === pickup.areaId
    );

  return (
    <section
      aria-labelledby="pickup-information-heading"
      className="space-y-6 rounded-2xl border bg-card p-5 sm:p-6"
    >
      <div className="flex items-start gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <MapPin
            className="size-5"
            aria-hidden="true"
          />
        </div>

        <div className="space-y-1">
          <h2
            id="pickup-information-heading"
            className="text-lg font-bold"
          >
            Pickup information
          </h2>

          <p className="text-sm text-muted-foreground">
            Tell us where and when you
            would prefer collection.
          </p>
        </div>
      </div>

      {/* Service Area */}

      <div className="space-y-2">
        <Label htmlFor="pickup-area">
          Service area *
        </Label>

        <Select
          value={pickup.areaId}
          disabled={disabled}
          onValueChange={(value) =>
            onChange({
              areaId: value,
            })
          }
        >
          <SelectTrigger
            id="pickup-area"
            className="w-full"
            aria-invalid={Boolean(
              errors["pickup.areaId"]
            )}
          >
            <SelectValue placeholder="Select your service area" />
          </SelectTrigger>

          <SelectContent>
            {areas.map((area) => (
              <SelectItem
                key={area._id}
                value={area._id}
              >
                {area.name}, {area.city}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {errors["pickup.areaId"] && (
          <p className="text-xs text-destructive">
            {errors["pickup.areaId"]}
          </p>
        )}

        {selectedArea && (
          <p className="text-xs text-muted-foreground">
            {selectedArea.description}
          </p>
        )}
      </div>

      {/* Pickup Address */}

      <div className="space-y-2">
        <Label htmlFor="pickup-address">
          Pickup address *
        </Label>

        <Textarea
          id="pickup-address"
          value={pickup.address}
          disabled={disabled}
          required
          maxLength={
            COLLECTION_LIMITS.maxAddressLength
          }
          placeholder="House, road, building and other address details..."
          rows={3}
          aria-invalid={Boolean(
            errors["pickup.address"]
          )}
          onChange={(event) =>
            onChange({
              address:
                event.target.value,
            })
          }
        />

        {errors["pickup.address"] && (
          <p className="text-xs text-destructive">
            {errors["pickup.address"]}
          </p>
        )}
      </div>

      {/* Pickup Date And Time */}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="preferred-date">
            Preferred pickup date *
          </Label>

          <Input
            id="preferred-date"
            type="date"
            min={range.min}
            max={range.max}
            value={pickup.preferredDate}
            disabled={disabled}
            required
            aria-invalid={Boolean(
              errors["pickup.preferredDate"]
            )}
            onChange={(event) =>
              onChange({
                preferredDate:
                  event.target.value,

                preferredTimeSlot: "",
              })
            }
          />

          {errors["pickup.preferredDate"] && (
            <p className="text-xs text-destructive">
              {errors["pickup.preferredDate"]}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="preferred-time-slot">
            Preferred time slot *
          </Label>

          <Select
            value={
              pickup.preferredTimeSlot
            }
            disabled={
              disabled ||
              !pickup.preferredDate ||
              availableSlots.length === 0
            }
            onValueChange={(value) => {
              const slot =
                PICKUP_TIME_SLOTS.find(
                  (entry) =>
                    entry.value === value
                );

              if (slot) {
                onChange({
                  preferredTimeSlot:
                    slot.value,
                });
              }
            }}
          >
            <SelectTrigger
              id="preferred-time-slot"
              className="w-full"
              aria-invalid={Boolean(
                errors[
                  "pickup.preferredTimeSlot"
                ]
              )}
            >
              <SelectValue placeholder="Select time slot" />
            </SelectTrigger>

            <SelectContent>
              {PICKUP_TIME_SLOTS.map(
                (slot) => (
                  <SelectItem
                    key={slot.value}
                    value={slot.value}
                    disabled={
                      !availableSlotValues.includes(
                        slot.value
                      )
                    }
                  >
                    {slot.label}
                  </SelectItem>
                )
              )}
            </SelectContent>
          </Select>

          {errors[
            "pickup.preferredTimeSlot"
          ] && (
            <p className="text-xs text-destructive">
              {
                errors[
                  "pickup.preferredTimeSlot"
                ]
              }
            </p>
          )}

          {pickup.preferredDate &&
            availableSlots.length === 0 && (
              <p className="text-xs text-warning">
                No eligible time slots.
                Select another date.
              </p>
            )}
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        All pickup times use Bangladesh
        Standard Time. Your preferred
        schedule is subject to confirmation.
      </p>

      {/* Additional Instructions */}

      <div className="space-y-2">
        <Label htmlFor="pickup-instructions">
          Additional instructions (optional)
        </Label>

        <Textarea
          id="pickup-instructions"
          value={pickup.instructions}
          disabled={disabled}
          maxLength={
            COLLECTION_LIMITS.maxInstructionsLength
          }
          placeholder="Landmarks, access instructions or collection notes..."
          rows={3}
          aria-invalid={Boolean(
            errors["pickup.instructions"]
          )}
          onChange={(event) =>
            onChange({
              instructions:
                event.target.value,
            })
          }
        />

        {errors["pickup.instructions"] && (
          <p className="text-xs text-destructive">
            {errors["pickup.instructions"]}
          </p>
        )}
      </div>
    </section>
  );
}