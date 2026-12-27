"use client";

import {
  Recycle,
  CircleCheck,
  CircleAlert,
} from "lucide-react";

import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";

import { Textarea } from "@/components/ui/textarea";

import {
  RecyclingCenterSelect,
} from "@/components/dashboard/operator/requests/recycling-center-select";

import {
  RECYCLING_LIMITS,
  calculateRecyclingBalance,
  type RecyclingItemFormValue,
} from "@/lib/collection/operator-recycling";

import {
  parseActualWeight,
} from "@/lib/collection/operator-collection";

import {
  formatWeight,
} from "@/lib/formatters";

import type {
  CollectionFormErrors,
} from "@/lib/collection/collection-form";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

import type {
  WasteItem,
} from "@/types/collection-request";

// =====================================
// Recycling Weight Field Properties
// =====================================

interface RecyclingWeightFieldProps {
  scope: ProtectedQueryScope;

  item: WasteItem;

  index: number;

  value: RecyclingItemFormValue;

  errors: CollectionFormErrors;

  disabled?: boolean;

  onChange: (
    changes: Partial<RecyclingItemFormValue>
  ) => void;
}

// =====================================
// Individual Recycling Weight Fields
// =====================================

export function RecyclingWeightField({
  scope,
  item,
  index,
  value,
  errors,
  disabled = false,
  onChange,
}: RecyclingWeightFieldProps) {
  const prefix =
    `recycling-${item._id}`;

  const errorPrefix =
    `items.${index}`;

  const recyclableWeight =
    parseActualWeight(
      value.recyclableWeight
    );

  const requiresCenter =
    Number.isFinite(
      recyclableWeight
    ) &&
    recyclableWeight > 0;

  const balance =
    calculateRecyclingBalance(
      item.actualWeight,

      value
    );

  return (
    <article className="min-w-0 space-y-5 rounded-xl border p-4 sm:p-5">

      {/* Waste Item Header */}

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

          <h3 className="wrap-break-word font-semibold">
            {item.categoryName}
          </h3>

          <p className="text-sm text-muted-foreground">
            Actual collected weight:{" "}

            <span className="font-semibold text-foreground">
              {formatWeight(
                item.actualWeight
              )}
            </span>
          </p>
        </div>
      </div>

      {/* Weight Fields */}

      <div className="grid gap-4 sm:grid-cols-2">

        <div className="space-y-2">
          <Label htmlFor={`${prefix}-recyclable`}>
            Recyclable weight (kg)
          </Label>

          <Input
            id={`${prefix}-recyclable`}
            type="number"
            inputMode="decimal"
            min={0}
            max={
              item.actualWeight ??
              RECYCLING_LIMITS.maxWeightPerItem
            }
            step="0.01"
            placeholder="0.00"
            value={
              value.recyclableWeight
            }
            disabled={disabled}
            aria-invalid={
              Boolean(
                errors[
                  `${errorPrefix}.recyclableWeight`
                ]
              )
            }
            onChange={(event) => {
              const nextValue =
                event.target.value;

              const weight =
                parseActualWeight(
                  nextValue
                );

              onChange({
                recyclableWeight:
                  nextValue,

                ...(
                  !Number.isFinite(weight) ||
                  weight <= 0
                    ? {
                        recyclingCenterId: "",
                      }
                    : {}
                ),
              });
            }}
          />

          {errors[
            `${errorPrefix}.recyclableWeight`
          ] && (
            <p className="text-xs text-destructive">
              {
                errors[
                  `${errorPrefix}.recyclableWeight`
                ]
              }
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor={`${prefix}-non-recyclable`}>
            Non-recyclable weight (kg)
          </Label>

          <Input
            id={`${prefix}-non-recyclable`}
            type="number"
            inputMode="decimal"
            min={0}
            max={
              item.actualWeight ??
              RECYCLING_LIMITS.maxWeightPerItem
            }
            step="0.01"
            placeholder="0.00"
            value={
              value.nonRecyclableWeight
            }
            disabled={disabled}
            aria-invalid={
              Boolean(
                errors[
                  `${errorPrefix}.nonRecyclableWeight`
                ]
              )
            }
            onChange={(event) =>
              onChange({
                nonRecyclableWeight:
                  event.target.value,
              })
            }
          />

          {errors[
            `${errorPrefix}.nonRecyclableWeight`
          ] && (
            <p className="text-xs text-destructive">
              {
                errors[
                  `${errorPrefix}.nonRecyclableWeight`
                ]
              }
            </p>
          )}
        </div>

      </div>

      {/* Weight Balance */}

      <div className="space-y-3 rounded-xl bg-muted/40 p-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-muted-foreground">
            Total entered weight
          </span>

          <span className="text-sm font-semibold">
            {balance.valid
              ? formatWeight(
                  balance.totalWeight
                )
              : "Not recorded"}
          </span>
        </div>

        {balance.valid && (
          <div
            role="status"
            className={
              balance.balanced
                ? "flex items-center gap-2 text-xs text-success"
                : "flex items-center gap-2 text-xs text-destructive"
            }
          >
            {balance.balanced ? (
              <CircleCheck className="size-4 shrink-0" />
            ) : (
              <CircleAlert className="size-4 shrink-0" />
            )}

            {balance.balanced
              ? "Weight balance is valid."
              : (
                  balance.remainingWeight ??
                  0
                ) > 0
                ? "Some collected weight remains unaccounted for."
                : "Entered weight exceeds actual collected weight."}
          </div>
        )}

        {errors[
          `${errorPrefix}.balance`
        ] && (
          <p
            role="alert"
            className="text-xs text-destructive"
          >
            {
              errors[
                `${errorPrefix}.balance`
              ]
            }
          </p>
        )}
      </div>

      {/* Recycling Center */}

      <RecyclingCenterSelect
        id={`${prefix}-center`}
        scope={scope}
        categoryId={item.categoryId}
        value={value.recyclingCenterId}
        required={requiresCenter}
        disabled={disabled}
        error={
          errors[
            `${errorPrefix}.recyclingCenterId`
          ]
        }
        onChange={(recyclingCenterId) =>
          onChange({
            recyclingCenterId,
          })
        }
      />

      {/* Individual Processing Notes */}

      <div className="space-y-2">
        <Label htmlFor={`${prefix}-notes`}>
          Processing notes (optional)
        </Label>

        <Textarea
          id={`${prefix}-notes`}
          value={value.notes}
          rows={3}
          disabled={disabled}
          maxLength={
            RECYCLING_LIMITS.maxNotesLength
          }
          placeholder="Record recycling or disposal information..."
          onChange={(event) =>
            onChange({
              notes:
                event.target.value,
            })
          }
        />

        <div className="flex justify-end text-xs text-muted-foreground">
          {value.notes.length}/
          {
            RECYCLING_LIMITS.maxNotesLength
          }
        </div>

        {errors[
          `${errorPrefix}.notes`
        ] && (
          <p className="text-xs text-destructive">
            {
              errors[
                `${errorPrefix}.notes`
              ]
            }
          </p>
        )}
      </div>

    </article>
  );
}