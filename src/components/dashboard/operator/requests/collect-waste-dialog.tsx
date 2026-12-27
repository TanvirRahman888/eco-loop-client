
"use client";

import { useState } from "react";

import {
  Truck,
  Scale,
  Info,
  Package,
} from "lucide-react";

import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";

import { Textarea } from "@/components/ui/textarea";

import {
  OperatorActionDialog,
} from "@/components/dashboard/operator/requests/operator-action-dialog";

import {
  WasteImageField,
} from "@/components/dashboard/customer/requests/waste-image-field";

import {
  OPERATOR_COLLECTION_LIMITS,
  createCollectWasteForm,
  createCollectWastePayload,
  calculateActualWeightSummary,
  type CollectWasteFormValue,
} from "@/lib/collection/operator-collection";

import {
  createCollectWasteSchema,
} from "@/lib/validations/operator-collection.validation";

import {
  mapCollectionIssues,
  type CollectionFormErrors,
} from "@/lib/collection/collection-form";

import {
  formatWeight,
  formatCurrency,
} from "@/lib/formatters";

import type {
  CollectionRequest,
  CollectWasteInput,
} from "@/types/collection-request";

// =====================================
// Collection Dialog Properties
// =====================================

interface CollectWasteDialogProps {
  request: CollectionRequest;

  disabled?: boolean;

  onConfirm: (
    input: CollectWasteInput
  ) => Promise<void>;

  onFailure?: () => void;
}

// =====================================
// Actual Waste Collection Dialog
// =====================================

export function CollectWasteDialog({
  request,
  disabled = false,
  onConfirm,
  onFailure,
}: CollectWasteDialogProps) {
  const [form, setForm] =
    useState<CollectWasteFormValue>(
      () => createCollectWasteForm(
        request
      )
    );

  const [errors, setErrors] =
    useState<CollectionFormErrors>({});

  const summary =
    calculateActualWeightSummary(
      form.items
    );

  // ===================================
  // Reset Collection Form
  // ===================================

  function resetForm() {
    setForm(
      createCollectWasteForm(
        request
      )
    );

    setErrors({});
  }

  // ===================================
  // Update Actual Weight
  // ===================================

  function updateActualWeight(
    categoryId: string,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,

      items: previous.items.map(
        (item) =>
          item.categoryId === categoryId
            ? {
                ...item,

                actualWeight: value,
              }
            : item
      ),
    }));

    setErrors({});
  }

  // ===================================
  // Submit Actual Collection
  // ===================================

  async function handleConfirm() {
    setErrors({});

    const payload =
      createCollectWastePayload(
        form
      );

    const schema =
      createCollectWasteSchema(
        request
      );

    const result =
      schema.safeParse(payload);

    if (!result.success) {
      setErrors(
        mapCollectionIssues(
          result.error.issues
        )
      );

      throw new Error(
        "Review the actual waste weights and collection information."
      );
    }

    await onConfirm(result.data);
  }

  return (
    <OperatorActionDialog
      title="Record actual waste collection"
      description={`Enter the measured waste weights for request ${request.requestNumber}.`}
      triggerText="Record Collection"
      confirmText="Confirm Collection"
      pendingText="Recording..."
      icon={
        <Truck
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
        <div className="space-y-6">

          {/* Waste Item Heading */}

          <div className="space-y-1">
            <h3 className="font-semibold">
              Actual waste weights
            </h3>

            <p className="text-xs leading-relaxed text-muted-foreground">
              Record the measured weight
              of every requested waste
              category. Enter 0 kg if no
              waste was collected for
              that category.
            </p>
          </div>

          {/* Actual Weight Fields */}

          <div className="space-y-4">
            {request.items.map(
              (item, index) => {
                const formItem =
                  form.items.find(
                    (value) =>
                      value.categoryId ===
                      item.categoryId
                  );

                const fieldError =
                  errors[
                    `items.${index}.actualWeight`
                  ];

                const inputId =
                  `actual-weight-${item.categoryId}`;

                return (
                  <div
                    key={item.categoryId}
                    className="min-w-0 space-y-4 rounded-xl border p-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Package
                          className="size-5"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="min-w-0">
                        <h4 className="wrap-break-word font-semibold">
                          {item.categoryName}
                        </h4>

                        <p className="text-xs text-muted-foreground">
                          Estimated:{" "}
                          {formatWeight(
                            item.estimatedWeight
                          )}
                        </p>

                        <p className="text-xs text-muted-foreground">
                          Rate:{" "}
                          {formatCurrency(
                            item.pricePerKg
                          )}{" "}
                          / kg
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={inputId}>
                        Actual weight (kg) *
                      </Label>

                      <Input
                        id={inputId}
                        type="number"
                        inputMode="decimal"
                        min={
                          OPERATOR_COLLECTION_LIMITS.minActualWeight
                        }
                        max={
                          OPERATOR_COLLECTION_LIMITS.maxActualWeight
                        }
                        step="0.01"
                        placeholder="0.00"
                        value={
                          formItem?.actualWeight ??
                          ""
                        }
                        disabled={isPending}
                        aria-invalid={
                          Boolean(fieldError)
                        }
                        aria-describedby={
                          `${inputId}-help`
                        }
                        onChange={(event) =>
                          updateActualWeight(
                            item.categoryId,
                            event.target.value
                          )
                        }
                      />

                      <p
                        id={`${inputId}-help`}
                        className={
                          fieldError
                            ? "text-xs text-destructive"
                            : "text-xs text-muted-foreground"
                        }
                      >
                        {fieldError ||
                          "Enter 0–10,000 kg, using up to two decimal places."}
                      </p>
                    </div>
                  </div>
                );
              }
            )}

            {errors.items && (
              <p
                role="alert"
                className="text-sm text-destructive"
              >
                {errors.items}
              </p>
            )}
          </div>

          {/* Total Actual Weight */}

          <div className="space-y-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
            <div className="flex items-center gap-2">
              <Scale
                className="size-5 text-primary"
                aria-hidden="true"
              />

              <span className="text-sm font-semibold">
                Total entered weight
              </span>
            </div>

            <p
              aria-live="polite"
              className="text-2xl font-bold text-primary tabular-nums"
            >
              {formatWeight(
                summary.totalWeight
              )}
            </p>

            <p className="text-xs text-muted-foreground">
              {summary.validItemCount} of{" "}
              {request.items.length} waste
              categories have valid weights.
            </p>
          </div>

          {/* Collection Proof Photograph */}

          <div className="space-y-3">
            <h3 className="font-semibold">
              Collection proof
            </h3>

            <WasteImageField
              id="operator-collection-proof"
              value={form.proofImage}
              error={errors.proofImage}
              disabled={isPending}
              onChange={(proofImage) => {
                setForm((previous) => ({
                  ...previous,

                  proofImage,
                }));

                setErrors({});
              }}
            />
          </div>

          {/* Collection Notes */}

          <div className="space-y-2">
            <Label htmlFor="operator-collection-notes">
              Collection notes (optional)
            </Label>

            <Textarea
              id="operator-collection-notes"
              rows={4}
              value={form.notes}
              disabled={isPending}
              maxLength={
                OPERATOR_COLLECTION_LIMITS.maxCollectionNotesLength
              }
              placeholder="Record relevant collection observations..."
              aria-invalid={
                Boolean(errors.notes)
              }
              onChange={(event) => {
                setForm((previous) => ({
                  ...previous,

                  notes:
                    event.target.value,
                }));

                setErrors({});
              }}
            />

            <div className="flex justify-between gap-3 text-xs text-muted-foreground">
              <span>
                Optional collection observations.
              </span>

              <span>
                {form.notes.length}/
                {
                  OPERATOR_COLLECTION_LIMITS.maxCollectionNotesLength
                }
              </span>
            </div>

            {errors.notes && (
              <p
                role="alert"
                className="text-xs text-destructive"
              >
                {errors.notes}
              </p>
            )}
          </div>

          {/* Final Fee Information */}

          <div className="flex items-start gap-3 rounded-xl bg-muted/40 p-4">
            <Info
              className="mt-0.5 size-4 shrink-0 text-primary"
              aria-hidden="true"
            />

            <p className="text-xs leading-relaxed text-muted-foreground">
              The server calculates the
              final collection fee using
              actual waste weights and the
              original collection rates.
              Recording collection does not
              immediately request customer
              payment. Final fee confirmation
              is a separate operation.
            </p>
          </div>

        </div>
      )}
    </OperatorActionDialog>
  );
}
