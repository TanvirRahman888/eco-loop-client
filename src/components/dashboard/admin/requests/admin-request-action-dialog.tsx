
"use client";

import {
  useId,
  useRef,
  useState,
} from "react";

import {
  CircleCheck,
  CircleX,
  RefreshCw,
  Ban,
  LoaderCircle,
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
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import {
  ActiveOperatorSelect,
} from "@/components/dashboard/admin/requests/active-operator-select";

import {
  ADMIN_COLLECTION_LIMITS,
  ADMIN_COLLECTION_ACTION_LABELS,
  type AdminCollectionAction,
} from "@/lib/collection/admin-collection";

import {
  approveCollectionRequestSchema,
  rejectCollectionRequestSchema,
  reassignOperatorSchema,
  adminCancelCollectionRequestSchema,
} from "@/lib/validations/admin-collection.validation";

import {
  getMutationErrorMessage,
} from "@/lib/api/error-message";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

import type {
  CollectionRequest,
  ApproveCollectionRequestInput,
  RejectCollectionRequestInput,
  ReassignOperatorInput,
  CancelCollectionRequestInput,
} from "@/types/collection-request";

import type {
  ManagedUser,
} from "@/types/user-management";

// =====================================
// Discriminated Action Submission
// =====================================

export type AdminActionSubmission =
  | {
      action: "approve";

      input: ApproveCollectionRequestInput;
    }
  | {
      action: "reject";

      input: RejectCollectionRequestInput;
    }
  | {
      action: "reassign";

      input: ReassignOperatorInput;
    }
  | {
      action: "cancel";

      input: CancelCollectionRequestInput;
    };

// =====================================
// Action Dialog Props
// =====================================

interface AdminRequestActionDialogProps {
  action: AdminCollectionAction;

  request: CollectionRequest;

  scope: ProtectedQueryScope;

  disabled?: boolean;

  onConfirm: (
    submission: AdminActionSubmission
  ) => Promise<void>;

  onFailure?: () => void;
}

// =====================================
// Dialog Configuration
// =====================================

const ACTION_CONFIG = {
  approve: {
    title: "Approve collection request?",

    description:
      "Approve this collection request and assign an active operator.",

    confirmText: "Confirm Approval",

    icon: CircleCheck,
  },

  reject: {
    title: "Reject collection request?",

    description:
      "Reject this request and provide a reason explaining the decision.",

    confirmText: "Confirm Rejection",

    icon: CircleX,
  },

  reassign: {
    title: "Reassign collection operator?",

    description:
      "Transfer this collection request to a different active operator.",

    confirmText: "Confirm Reassignment",

    icon: RefreshCw,
  },

  cancel: {
    title: "Cancel collection request?",

    description:
      "Cancel this collection request. A cancelled request cannot be resumed.",

    confirmText: "Confirm Cancellation",

    icon: Ban,
  },
} as const;

// =====================================
// Administrator Action Dialog
// =====================================

export function AdminRequestActionDialog({
  action,

  request,

  scope,

  disabled = false,

  onConfirm,

  onFailure,
}: AdminRequestActionDialogProps) {
  const reasonId = useId();

  const [open, setOpen] =
    useState(false);

  const [reason, setReason] =
    useState("");

  const [selectedOperator, setSelectedOperator] =
    useState<ManagedUser | null>(null);

  const [error, setError] =
    useState("");

  const [isPending, setIsPending] =
    useState(false);

  const submissionLock =
    useRef(false);

  const config = ACTION_CONFIG[action];

  const Icon = config.icon;

  const requiresOperator =
    action === "approve" ||
    action === "reassign";

  const requiresReason =
    action !== "approve";

  const isDestructive =
    action === "reject" ||
    action === "cancel";

  // ===================================
  // Reset Form
  // ===================================

  function resetForm() {
    setReason("");

    setSelectedOperator(null);

    setError("");
  }

  // ===================================
  // Dialog State
  // ===================================

  function handleOpenChange(
    nextOpen: boolean
  ) {
    if (submissionLock.current) {
      return;
    }

    if (nextOpen && disabled) {
      return;
    }

    resetForm();

    setOpen(nextOpen);
  }

  // ===================================
  // Validate Action Submission
  // ===================================

  function buildSubmission():
    AdminActionSubmission {
    switch (action) {
      case "approve": {
        const result =
          approveCollectionRequestSchema.safeParse({
            operatorId:
              selectedOperator?.userId ?? "",
          });

        if (!result.success) {
          throw new Error(
            result.error.issues[0]?.message ??
              "Select a valid operator."
          );
        }

        return {
          action: "approve",

          input: result.data,
        };
      }

      case "reject": {
        const result =
          rejectCollectionRequestSchema.safeParse({
            reason,
          });

        if (!result.success) {
          throw new Error(
            result.error.issues[0]?.message ??
              "Provide a rejection reason."
          );
        }

        return {
          action: "reject",

          input: result.data,
        };
      }

      case "reassign": {
        const result =
          reassignOperatorSchema.safeParse({
            operatorId:
              selectedOperator?.userId ?? "",

            reason,
          });

        if (!result.success) {
          throw new Error(
            result.error.issues[0]?.message ??
              "Provide valid reassignment information."
          );
        }

        if (
          result.data.operatorId ===
          request.operatorId
        ) {
          throw new Error(
            "Select a different collection operator."
          );
        }

        return {
          action: "reassign",

          input: result.data,
        };
      }

      case "cancel": {
        const result =
          adminCancelCollectionRequestSchema.safeParse({
            reason,
          });

        if (!result.success) {
          throw new Error(
            result.error.issues[0]?.message ??
              "Provide a cancellation reason."
          );
        }

        return {
          action: "cancel",

          input: result.data,
        };
      }
    }
  }

  // ===================================
  // Confirm Administrative Action
  // ===================================

  async function handleConfirm() {
    if (
      disabled ||
      submissionLock.current
    ) {
      return;
    }

    setError("");

    let submission: AdminActionSubmission;

    try {
      submission = buildSubmission();
    } catch (validationError) {
      setError(
        validationError instanceof Error
          ? validationError.message
          : "Invalid action information."
      );

      return;
    }

    submissionLock.current = true;

    setIsPending(true);

    try {
      await onConfirm(submission);

      setOpen(false);

      resetForm();
    } catch (mutationError) {
      setError(
        getMutationErrorMessage(
          mutationError
        )
      );

      onFailure?.();
    } finally {
      submissionLock.current = false;

      setIsPending(false);
    }
  }

  // ===================================
  // Confirmation Eligibility
  // ===================================

  const confirmDisabled =
    disabled ||
    isPending ||
    (
      requiresOperator &&
      !selectedOperator
    ) ||
    (
      requiresReason &&
      !reason.trim()
    );

  // ===================================
  // Action Dialog Interface
  // ===================================

  return (
    <AlertDialog
      open={open}
      onOpenChange={handleOpenChange}
    >
      <AlertDialogTrigger asChild>
        <Button
          type="button"
          variant={
            isDestructive
              ? "destructive"
              : "default"
          }
          disabled={disabled}
          className="w-full rounded-xl"
        >
          <Icon
            className="size-4"
            aria-hidden="true"
          />

          {ADMIN_COLLECTION_ACTION_LABELS[action]}
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent
        className="
          flex max-h-[85dvh]
          max-w-[calc(100%-2rem)]
          flex-col gap-5 overflow-y-auto
          sm:max-w-2xl
        "
        aria-busy={isPending}
        onEscapeKeyDown={(event) => {
          if (submissionLock.current) {
            event.preventDefault();
          }
        }}
      >
        <AlertDialogHeader>
          <AlertDialogTitle>
            {config.title}
          </AlertDialogTitle>

          <AlertDialogDescription>
            {config.description}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {/* Request Information */}

        <div className="space-y-1 rounded-xl border bg-muted/30 p-4">
          <p className="text-xs text-muted-foreground">
            Collection request
          </p>

          <p className="wrap-break-word font-semibold">
            {request.requestNumber}
          </p>

          <p className="wrap-break-word text-sm text-muted-foreground">
            Customer: {request.customer.name}
          </p>

          {action === "reassign" && (
            <p className="wrap-break-word text-sm text-muted-foreground">
              Current operator:{" "}
              {request.operator?.name || "Unavailable"}
            </p>
          )}
        </div>

        {/* Active Operator Selection */}

        {open && requiresOperator && (
          <ActiveOperatorSelect
            scope={scope}
            selectedOperator={selectedOperator}
            excludedOperatorId={
              action === "reassign"
                ? request.operatorId
                : undefined
            }
            disabled={isPending || disabled}
            onSelect={(operator) => {
              setSelectedOperator(operator);

              setError("");
            }}
          />
        )}

        {/* Administrative Reason */}

        {requiresReason && (
          <div className="space-y-2">
            <Label htmlFor={reasonId}>
              {action === "reject"
                ? "Rejection reason"
                : action === "reassign"
                  ? "Reassignment reason"
                  : "Cancellation reason"}{" "}
              *
            </Label>

            <Textarea
              id={reasonId}
              rows={4}
              value={reason}
              disabled={isPending || disabled}
              maxLength={
                ADMIN_COLLECTION_LIMITS.maxReasonLength
              }
              placeholder="Provide a clear reason for this administrative action..."
              onChange={(event) => {
                setReason(event.target.value);

                setError("");
              }}
            />

            <div className="flex justify-between gap-3 text-xs text-muted-foreground">
              <span>A reason is required.</span>

              <span>
                {reason.length}/
                {ADMIN_COLLECTION_LIMITS.maxReasonLength}
              </span>
            </div>
          </div>
        )}

        {/* Validation Or Mutation Error */}

        {error && (
          <p
            role="alert"
            className="
              rounded-lg bg-danger-muted
              p-3 text-sm text-destructive
            "
          >
            {error}
          </p>
        )}

        {/* Confirmation Controls */}

        <AlertDialogFooter>
          <AlertDialogCancel
            disabled={isPending}
            className="min-h-10"
          >
            Close
          </AlertDialogCancel>

          <AlertDialogAction
            variant={
              isDestructive
                ? "destructive"
                : "default"
            }
            disabled={confirmDisabled}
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
              ? "Processing..."
              : config.confirmText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
