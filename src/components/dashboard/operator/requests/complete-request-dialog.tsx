"use client";

import { useState } from "react";

import {
  PackageCheck,
  CircleCheck,
} from "lucide-react";

import { Label } from "@/components/ui/label";

import { Textarea } from "@/components/ui/textarea";

import {
  OperatorActionDialog,
} from "@/components/dashboard/operator/requests/operator-action-dialog";

import {
  RECYCLING_LIMITS,
} from "@/lib/collection/operator-recycling";

import {
  completeCollectionRequestSchema,
} from "@/lib/validations/operator-recycling.validation";

import type {
  CollectionRequest,
} from "@/types/collection-request";

import type {
  CompleteCollectionRequestInput,
} from "@/types/recycling";

// =====================================
// Completion Dialog Properties
// =====================================

interface CompleteRequestDialogProps {
  request: CollectionRequest;

  disabled?: boolean;

  onConfirm: (
    input: CompleteCollectionRequestInput
  ) => Promise<void>;

  onFailure?: () => void;
}

// =====================================
// Collection Completion Dialog
// =====================================

export function CompleteRequestDialog({
  request,
  disabled = false,
  onConfirm,
  onFailure,
}: CompleteRequestDialogProps) {
  const [notes, setNotes] =
    useState("");

  const [error, setError] =
    useState("");

  function resetForm() {
    setNotes("");

    setError("");
  }

  async function handleConfirm() {
    setError("");

    const result =
      completeCollectionRequestSchema.safeParse({
        notes,
      });

    if (!result.success) {
      const message =
        result.error.issues[0]?.message ??
        "Invalid completion notes.";

      setError(message);

      throw new Error(message);
    }

    await onConfirm(result.data);
  }

  return (
    <OperatorActionDialog
      title="Complete collection request"
      description={`Confirm final completion of request ${request.requestNumber}.`}
      triggerText="Complete Request"
      confirmText="Confirm Completion"
      pendingText="Completing..."
      icon={
        <PackageCheck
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

          {/* Completion Requirements */}

          <div className="space-y-3 rounded-xl border bg-primary/5 p-4">
            <h3 className="text-sm font-semibold">
              Completion requirements
            </h3>

            {[
              "Waste collection recorded",
              "Final collection fee confirmed",
              "Customer payment completed",
              "All recycling results recorded",
            ].map((requirement) => (
              <div
                key={requirement}
                className="flex items-center gap-3"
              >
                <CircleCheck
                  className="size-4 shrink-0 text-success"
                  aria-hidden="true"
                />

                <span className="text-sm">
                  {requirement}
                </span>
              </div>
            ))}
          </div>

          {/* Completion Notes */}

          <div className="space-y-2">
            <Label htmlFor="operator-completion-notes">
              Completion notes (optional)
            </Label>

            <Textarea
              id="operator-completion-notes"
              value={notes}
              rows={4}
              disabled={isPending}
              maxLength={
                RECYCLING_LIMITS.maxNotesLength
              }
              placeholder="Record any final observations..."
              aria-invalid={
                Boolean(error)
              }
              onChange={(event) => {
                setNotes(
                  event.target.value
                );

                setError("");
              }}
            />

            <p className="text-right text-xs text-muted-foreground">
              {notes.length}/
              {
                RECYCLING_LIMITS.maxNotesLength
              }
            </p>

            {error && (
              <p
                role="alert"
                className="text-xs text-destructive"
              >
                {error}
              </p>
            )}
          </div>

          <div className="rounded-xl bg-muted/40 p-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Completing this request
              finishes its operational
              lifecycle. The customer
              will be notified and the
              completion event will
              appear in the request
              timeline.
            </p>
          </div>

        </div>
      )}
    </OperatorActionDialog>
  );
}