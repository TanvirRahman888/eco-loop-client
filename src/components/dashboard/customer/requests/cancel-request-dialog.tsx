"use client";

import {
  useRef,
  useState,
} from "react";

import {
  CircleX,
  LoaderCircle,
  TriangleAlert,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import {
  cancelCollectionRequestSchema,
} from "@/lib/validations/collection-request.validation";

import {
  getMutationErrorMessage,
} from "@/lib/api/error-message";

import type {
  CancelCollectionRequestInput,
} from "@/types/collection-request";

// =====================================
// Cancellation Dialog Properties
// =====================================

interface CancelRequestDialogProps {
  requestNumber: string;

  disabled?: boolean;

  onConfirm: (
    input: CancelCollectionRequestInput
  ) => Promise<void>;

  onFailure?: () => void;
}

// =====================================
// Customer Cancellation Dialog
// =====================================

export function CancelRequestDialog({
  requestNumber,
  disabled = false,
  onConfirm,
  onFailure,
}: CancelRequestDialogProps) {
  const [open, setOpen] =
    useState(false);

  const [reason, setReason] =
    useState("");

  const [error, setError] =
    useState("");

  const [isPending, setIsPending] =
    useState(false);

  const submissionLock =
    useRef(false);

  // ===================================
  // Dialog State
  // ===================================

  function handleOpenChange(
    nextOpen: boolean
  ) {
    if (submissionLock.current) {
      return;
    }

    setOpen(nextOpen);

    if (!nextOpen) {
      setReason("");

      setError("");
    }
  }

  // ===================================
  // Confirm Cancellation
  // ===================================

  async function handleConfirm() {
    if (
      disabled ||
      submissionLock.current
    ) {
      return;
    }

    setError("");

    const result =
      cancelCollectionRequestSchema.safeParse({
        reason,
      });

    if (!result.success) {
      setError(
        result.error.issues[0]?.message ??
          "Provide a valid cancellation reason."
      );

      return;
    }

    submissionLock.current = true;

    setIsPending(true);

    try {
      await onConfirm(result.data);

      setOpen(false);

      setReason("");

      setError("");
    } catch (error) {
      setError(
        getMutationErrorMessage(error)
      );

      onFailure?.();
    } finally {
      submissionLock.current = false;

      setIsPending(false);
    }
  }

  return (
    <AlertDialog
      open={open}
      onOpenChange={handleOpenChange}
    >
      {/* Cancellation Trigger */}

      <AlertDialogTrigger asChild>
        <Button
          type="button"
          variant="destructive"
          disabled={disabled}
          className="w-full rounded-xl"
        >
          <CircleX
            className="size-4"
            aria-hidden="true"
          />

          Cancel Request
        </Button>
      </AlertDialogTrigger>

      {/* Cancellation Dialog */}

      <AlertDialogContent
        className="max-w-[calc(100%-2rem)] sm:max-w-lg"
        aria-busy={isPending}
        onEscapeKeyDown={(event) => {
          if (submissionLock.current) {
            event.preventDefault();
          }
        }}
      >
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-danger-muted text-destructive">
            <TriangleAlert
              className="size-5"
              aria-hidden="true"
            />
          </AlertDialogMedia>

          <AlertDialogTitle>
            Cancel collection request?
          </AlertDialogTitle>

          <AlertDialogDescription>
            You are requesting cancellation
            of collection request {requestNumber}.
            Once cancelled, this request
            cannot be resumed.
          </AlertDialogDescription>
        </AlertDialogHeader>

        {/* Cancellation Reason */}

        <div className="space-y-3">
          <Label htmlFor="cancellation-reason">
            Cancellation reason *
          </Label>

          <Textarea
            id="cancellation-reason"
            value={reason}
            disabled={isPending}
            maxLength={1000}
            rows={4}
            placeholder="Please explain why you want to cancel this collection request..."
            aria-invalid={Boolean(error)}
            aria-describedby="cancellation-reason-help"
            onChange={(event) => {
              setReason(
                event.target.value
              );

              setError("");
            }}
          />

          <div
            id="cancellation-reason-help"
            className="flex justify-between gap-3 text-xs text-muted-foreground"
          >
            <span>
              A cancellation reason is required.
            </span>

            <span>
              {reason.length}/1000
            </span>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-danger-muted p-3 text-sm text-destructive"
            >
              {error}
            </p>
          )}
        </div>

        {/* Dialog Actions */}

        <AlertDialogFooter>
          <AlertDialogCancel
            disabled={isPending}
            className="min-h-10"
          >
            Keep Request
          </AlertDialogCancel>

          <AlertDialogAction
            variant="destructive"
            disabled={
              disabled ||
              isPending ||
              reason.trim().length === 0
            }
            className="min-h-10"
            onClick={(event) => {
              event.preventDefault();

              void handleConfirm();
            }}
          >
            {isPending && (
              <LoaderCircle
                className="size-4 motion-safe:animate-spin"
                aria-hidden="true"
              />
            )}

            {isPending
              ? "Cancelling..."
              : "Confirm Cancellation"}
          </AlertDialogAction>
        </AlertDialogFooter>

      </AlertDialogContent>
    </AlertDialog>
  );
}