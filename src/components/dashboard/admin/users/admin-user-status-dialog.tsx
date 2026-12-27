
"use client";

import {
  useRef,
  useState,
} from "react";

import {
  UserRoundCheck,
  UserRoundX,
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
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import {
  AccountStatusBadge,
  RoleBadge,
} from "@/components/shared/status-badge";

import {
  UserAvatar,
} from "@/components/shared/user-avatar";

import {
  getMutationErrorMessage,
} from "@/lib/api/error-message";

import {
  getNextAccountStatus,
  getAccountStatusActionLabel,
} from "@/lib/users/admin-user-management";

import type {
  ManagedUser,
} from "@/types/user-management";

import type {
  AccountStatus,
} from "@/types/status";

// =====================================
// Account Status Dialog Properties
// =====================================

interface AdminUserStatusDialogProps {
  user: ManagedUser;

  disabled?: boolean;

  onUpdate: (
    user: ManagedUser,

    status: AccountStatus
  ) => Promise<void>;

  onFailure?: () => void;
}

// =====================================
// Account Status Confirmation Dialog
// =====================================

export function AdminUserStatusDialog({
  user,

  disabled = false,

  onUpdate,

  onFailure,
}: AdminUserStatusDialogProps) {
  const [open, setOpen] =
    useState(false);

  const [error, setError] =
    useState("");

  const [isPending, setIsPending] =
    useState(false);

  const submissionLock =
    useRef(false);

  const nextStatus =
    getNextAccountStatus(
      user.accountStatus
    );

  const isDeactivation =
    nextStatus === "INACTIVE";

  const ActionIcon =
    isDeactivation
      ? UserRoundX
      : UserRoundCheck;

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

    setOpen(nextOpen);
  }

  // ===================================
  // Execute Account Status Update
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
      await onUpdate(
        user,
        nextStatus
      );

      setOpen(false);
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

  // ===================================
  // Status Confirmation Interface
  // ===================================

  return (
    <AlertDialog
      open={open}
      onOpenChange={handleOpenChange}
    >
      <AlertDialogTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={disabled}
          className={
            isDeactivation
              ? "text-destructive hover:text-destructive"
              : "text-success hover:text-success"
          }
        >
          <ActionIcon
            className="size-4"
            aria-hidden="true"
          />

          {isDeactivation
            ? "Deactivate"
            : "Activate"}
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
          <AlertDialogMedia
            className={
              isDeactivation
                ? "bg-danger-muted text-destructive"
                : "bg-success-muted text-success"
            }
          >
            <ActionIcon
              className="size-5"
              aria-hidden="true"
            />
          </AlertDialogMedia>

          <AlertDialogTitle>
            {isDeactivation
              ? "Deactivate this account?"
              : "Activate this account?"}
          </AlertDialogTitle>

          <AlertDialogDescription>
            {isDeactivation
              ? "The user's access to EcoLoop will be restricted. Existing records will remain available to authorized administrators."
              : "Restore access to EcoLoop for this user, subject to the application's authentication and authorization requirements."}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {/* Selected Account */}

        <div className="flex min-w-0 items-start gap-3 rounded-xl border bg-muted/30 p-4">
          <UserAvatar
            name={user.name}
            imageUrl={user.image}
            size="lg"
            decorative
          />

          <div className="min-w-0 flex-1 space-y-2">
            <p className="wrap-break-word font-semibold">
              {user.name}
            </p>

            <p className="wrap-break-word text-xs text-muted-foreground">
              {user.email}
            </p>

            <div className="flex flex-wrap gap-2">
              <RoleBadge
                role={user.role}
              />

              <AccountStatusBadge
                status={user.accountStatus}
              />
            </div>
          </div>
        </div>

        {/* Account Deactivation Warning */}

        {isDeactivation && (
          <div className="flex items-start gap-3 rounded-xl bg-warning-muted p-4">
            <TriangleAlert
              className="mt-0.5 size-5 shrink-0 text-warning"
              aria-hidden="true"
            />

            <p className="text-xs leading-relaxed text-muted-foreground">
              Account deactivation may revoke
              existing sessions. The backend
              may reject this operation when
              active collection or other account
              restrictions apply.
            </p>
          </div>
        )}

        {/* API Error */}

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
            className="min-h-10"
          >
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            variant={
              isDeactivation
                ? "destructive"
                : "default"
            }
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
                className="size-4 motion-safe:animate-spin"
                aria-hidden="true"
              />
            )}

            {isPending
              ? "Updating Account..."
              : getAccountStatusActionLabel(
                  user.accountStatus
                )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
