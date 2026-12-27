
"use client";

import {
  useRef,
  useState,
} from "react";

import {
  CircleCheck,
  Archive,
  Trash2,
  LoaderCircle,
  TriangleAlert,
} from "lucide-react";

import { Button } from "@/components/ui/button";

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
  ADMIN_RESOURCE_CONFIG,
  RESOURCE_ACTION_LABELS,
  canPerformResourceAction,
  type ManagedResource,
  type ManagedResourceType,
  type ResourceAction,
} from "@/lib/resources/admin-resource-management";

import {
  getMutationErrorMessage,
} from "@/lib/api/error-message";

// =====================================
// Resource Action Dialog Properties
// =====================================

interface AdminResourceActionDialogProps<
  TResource extends ManagedResource
> {
  resource: TResource;

  resourceType: ManagedResourceType;

  action: ResourceAction;

  disabled?: boolean;

  onConfirm: (
    resource: TResource,

    action: ResourceAction
  ) => Promise<void>;

  onFailure?: () => void;
}

// =====================================
// Resource Action Icons
// =====================================

const ACTION_ICONS = {
  activate: CircleCheck,

  deactivate: Archive,

  remove: Trash2,
} as const;

// =====================================
// Shared Resource Confirmation Dialog
// =====================================

export function AdminResourceActionDialog<
  TResource extends ManagedResource
>({
  resource,

  resourceType,

  action,

  disabled = false,

  onConfirm,

  onFailure,
}: AdminResourceActionDialogProps<TResource>) {
  const [open, setOpen] =
    useState(false);

  const [error, setError] =
    useState("");

  const [isPending, setIsPending] =
    useState(false);

  const submissionLock =
    useRef(false);

  const config =
    ADMIN_RESOURCE_CONFIG[resourceType];

  const Icon =
    ACTION_ICONS[action];

  const label =
    RESOURCE_ACTION_LABELS[action];

  const eligible =
    canPerformResourceAction(
      resource,
      action
    );

  const isDestructive =
    action === "remove";

  // ===================================
  // Dialog Description
  // ===================================

  const description =
    action === "activate"
      ? `Make this ${config.singular} available for eligible future collection operations.`
      : action === "deactivate"
        ? `Make this ${config.singular} unavailable for future selection while preserving its database record.`
        : `Request removal of this ${config.singular}. The server determines whether it can be permanently deleted or must be deactivated.`;

  // ===================================
  // Dialog State
  // ===================================

  function handleOpenChange(
    nextOpen: boolean
  ) {
    if (submissionLock.current) {
      return;
    }

    if (
      nextOpen &&
      (disabled || !eligible)
    ) {
      return;
    }

    setError("");

    setOpen(nextOpen);
  }

  // ===================================
  // Confirm Resource Action
  // ===================================

  async function handleConfirm() {
    if (
      disabled ||
      !eligible ||
      submissionLock.current
    ) {
      return;
    }

    setError("");

    submissionLock.current = true;

    setIsPending(true);

    try {
      await onConfirm(
        resource,
        action
      );

      setOpen(false);
    } catch (mutationError: unknown) {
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
  // Action Confirmation Interface
  // ===================================

  return (
    <AlertDialog
      open={open}
      onOpenChange={handleOpenChange}
    >
      <AlertDialogTrigger asChild>
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={
            disabled ||
            !eligible
          }
          className={
            isDestructive
              ? "text-destructive hover:text-destructive"
              : undefined
          }
        >
          <Icon
            className="size-4"
            aria-hidden="true"
          />

          {label}
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent
        className="
          max-w-[calc(100%-2rem)]
          sm:max-w-lg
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
            {label} {config.singular}?
          </AlertDialogTitle>

          <AlertDialogDescription>
            {description}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {/* Selected Resource */}

        <div className="space-y-2 rounded-xl border bg-muted/30 p-4">
          <p className="wrap-break-word font-semibold">
            {resource.name}
          </p>

          <p className="text-xs text-muted-foreground">
            Current status:{" "}
            {resource.isActive
              ? "Active"
              : "Inactive"}
          </p>
        </div>

        {/* Removal Warning */}

        {isDestructive && (
          <div className="flex items-start gap-3 rounded-xl bg-warning-muted p-4">
            <TriangleAlert
              className="mt-0.5 size-5 shrink-0 text-warning"
              aria-hidden="true"
            />

            <div className="space-y-2">
              <p className="text-sm font-medium">
                Permanent deletion is possible
              </p>

              <p className="text-xs leading-relaxed text-muted-foreground">
                An unused resource may be
                permanently deleted. Resources
                referenced by existing collection
                requests may instead be deactivated.
                Use the Deactivate action if you
                only want to disable availability.
              </p>
            </div>
          </div>
        )}

        {/* Mutation Error */}

        {error && (
          <p
            role="alert"
            className="
              rounded-xl bg-danger-muted
              p-3 text-sm text-destructive
            "
          >
            {error}
          </p>
        )}

        <AlertDialogFooter>
          <AlertDialogCancel
            disabled={isPending}
          >
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            variant={
              isDestructive
                ? "destructive"
                : "default"
            }
            disabled={
              disabled ||
              !eligible ||
              isPending
            }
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
              : `Confirm ${label}`}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
