
"use client";

import {
  useRef,
  useState,
  type ReactNode,
  type ReactElement,
} from "react";

import {
  LoaderCircle,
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
  getMutationErrorMessage,
} from "@/lib/api/error-message";

// =====================================
// Operator Action Dialog Properties
// =====================================

interface OperatorActionDialogProps {
  title: string;

  description: string;

  triggerText: string;

  confirmText: string;

  pendingText?: string;

  icon?: ReactElement;

  disabled?: boolean;

  onOpen?: () => void;

  onClose?: () => void;

  onConfirm: () => Promise<void>;

  onFailure?: () => void;

  children: (
    isPending: boolean
  ) => ReactNode;
}

// =====================================
// Reusable Operator Action Dialog
// =====================================

export function OperatorActionDialog({
  title,
  description,
  triggerText,
  confirmText,
  pendingText = "Processing...",
  icon,
  disabled = false,
  onOpen,
  onClose,
  onConfirm,
  onFailure,
  children,
}: OperatorActionDialogProps) {
  const [open, setOpen] =
    useState(false);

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

    if (nextOpen && disabled) {
      return;
    }

    setError("");

    if (nextOpen) {
      onOpen?.();
    } else {
      onClose?.();
    }

    setOpen(nextOpen);
  }

  // ===================================
  // Confirm Operational Action
  // ===================================

  async function handleConfirm() {
    if (
      disabled ||
      submissionLock.current
    ) {
      return;
    }

    setError("");

    submissionLock.current = true;

    setIsPending(true);

    try {
      await onConfirm();

      setOpen(false);

      onClose?.();
    } catch (error: unknown) {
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
      <AlertDialogTrigger asChild>
        <Button
          type="button"
          disabled={disabled}
          className="w-full rounded-xl"
        >
          {icon}

          {triggerText}
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent
        className="
          flex max-h-[85dvh] max-w-[calc(100%-2rem)]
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
            {title}
          </AlertDialogTitle>

          <AlertDialogDescription>
            {description}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {/* Operational Form */}

        <div className="min-w-0 space-y-4">
          {children(isPending)}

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
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            variant="default"
            disabled={
              disabled ||
              isPending
            }
            className="min-h-10"
            onClick={(event) => {
              event.preventDefault();

              void handleConfirm();
            }}
          >
            {isPending && (
              <LoaderCircle
                aria-hidden="true"
                className="size-4 motion-safe:animate-spin"
              />
            )}

            {isPending
              ? pendingText
              : confirmText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
