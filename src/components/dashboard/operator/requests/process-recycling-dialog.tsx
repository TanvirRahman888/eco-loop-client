"use client";

import { useState } from "react";

import {
  Recycle,
  Info,
} from "lucide-react";

import {
  OperatorActionDialog,
} from "@/components/dashboard/operator/requests/operator-action-dialog";

import {
  RecyclingWeightField,
} from "@/components/dashboard/operator/requests/recycling-weight-field";

import {
  createRecyclingForm,
  createRecyclingPayload,
  calculateRecyclingBalance,
  type RecyclingFormValue,
  type RecyclingItemFormValue,
} from "@/lib/collection/operator-recycling";

import {
  createProcessRecyclingSchema,
} from "@/lib/validations/operator-recycling.validation";

import {
  mapCollectionIssues,
  type CollectionFormErrors,
} from "@/lib/collection/collection-form";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

import type {
  CollectionRequest,
} from "@/types/collection-request";

import type {
  ProcessRecyclingInput,
} from "@/types/recycling";

// =====================================
// Recycling Dialog Properties
// =====================================

interface ProcessRecyclingDialogProps {
  scope: ProtectedQueryScope;

  request: CollectionRequest;

  disabled?: boolean;

  onConfirm: (
    input: ProcessRecyclingInput
  ) => Promise<void>;

  onFailure?: () => void;
}

// =====================================
// Recycling Processing Dialog
// =====================================

export function ProcessRecyclingDialog({
  scope,
  request,
  disabled = false,
  onConfirm,
  onFailure,
}: ProcessRecyclingDialogProps) {
  const [form, setForm] =
    useState<RecyclingFormValue>(
      () => createRecyclingForm(
        request
      )
    );

  const [errors, setErrors] =
    useState<CollectionFormErrors>({});

  const [
    formVersion,
    setFormVersion,
  ] = useState(0);

  const balancedItems =
    request.items.filter((item) => {
      const value =
        form.items.find(
          (entry) =>
            entry.itemId === item._id
        );

      return (
        value &&
        calculateRecyclingBalance(
          item.actualWeight,
          value
        ).balanced
      );
    }).length;

  // ===================================
  // Reset Recycling Form
  // ===================================

  function resetForm() {
    setForm(
      createRecyclingForm(
        request
      )
    );

    setErrors({});

    setFormVersion(
      (previous) => previous + 1
    );
  }

  // ===================================
  // Update Recycling Item
  // ===================================

  function updateItem(
    itemId: string,

    changes: Partial<RecyclingItemFormValue>
  ) {
    setForm((previous) => ({
      ...previous,

      items: previous.items.map(
        (item) =>
          item.itemId === itemId
            ? {
                ...item,

                ...changes,
              }
            : item
      ),
    }));

    setErrors({});
  }

  // ===================================
  // Validate And Submit Recycling
  // ===================================

  async function handleConfirm() {
    setErrors({});

    const payload =
      createRecyclingPayload(
        form
      );

    const result =
      createProcessRecyclingSchema(
        request
      ).safeParse(payload);

    if (!result.success) {
      setErrors(
        mapCollectionIssues(
          result.error.issues
        )
      );

      throw new Error(
        "Review recycling weights, waste items and recycling center selections."
      );
    }

    await onConfirm(result.data);
  }

  return (
    <OperatorActionDialog
      title="Process waste recycling"
      description={`Record recycling results for every waste item in request ${request.requestNumber}.`}
      triggerText="Process Recycling"
      confirmText="Confirm Recycling"
      pendingText="Processing..."
      icon={
        <Recycle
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

          {/* Recycling Instructions */}

          <div className="flex items-start gap-3 rounded-xl bg-primary/5 p-4">
            <Info
              className="mt-0.5 size-5 shrink-0 text-primary"
              aria-hidden="true"
            />

            <p className="text-sm leading-relaxed text-muted-foreground">
              Divide each actual
              collected weight into
              recyclable and
              non-recyclable portions.
              Select an active recycling
              center whenever recyclable
              weight is greater than zero.
            </p>
          </div>

          {/* Individual Recycling Items */}

          <div
            key={formVersion}
            className="space-y-4"
          >
            {request.items.map(
              (item, index) => {
                const value =
                  form.items.find(
                    (entry) =>
                      entry.itemId === item._id
                  );

                if (!value) {
                  return null;
                }

                return (
                  <RecyclingWeightField
                    key={item._id}
                    scope={scope}
                    item={item}
                    index={index}
                    value={value}
                    errors={errors}
                    disabled={isPending}
                    onChange={(changes) =>
                      updateItem(
                        item._id,
                        changes
                      )
                    }
                  />
                );
              }
            )}
          </div>

          {errors.items && (
            <p
              role="alert"
              className="rounded-lg bg-danger-muted p-3 text-sm text-destructive"
            >
              {errors.items}
            </p>
          )}

          {/* Processing Summary */}

          <div className="space-y-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
            <p className="text-sm font-semibold">
              Recycling weight verification
            </p>

            <p
              aria-live="polite"
              className="text-2xl font-bold text-primary"
            >
              {balancedItems}/
              {request.items.length}
            </p>

            <p className="text-xs text-muted-foreground">
              Waste items with balanced
              recycling weights.
            </p>
          </div>

          <p className="text-xs leading-relaxed text-muted-foreground">
            Recycling processing is
            submitted for the entire
            request. After successful
            processing, the recorded
            results cannot be processed
            again through this workflow.
          </p>

        </div>
      )}
    </OperatorActionDialog>
  );
}