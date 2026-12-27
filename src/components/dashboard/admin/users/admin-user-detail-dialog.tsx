
"use client";

import {
  useState,
  type ReactNode,
} from "react";

import {
  Eye,
  Mail,
  Phone,
  CalendarDays,
  ShieldCheck,
  Fingerprint,
  RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  UserAvatar,
} from "@/components/shared/user-avatar";

import {
  AccountStatusBadge,
  RoleBadge,
} from "@/components/shared/status-badge";

import {
  ErrorState,
} from "@/components/shared/error-state";

import {
  useAdminUser,
} from "@/hooks/queries/use-user-management";

import {
  resolveQueryState,
} from "@/lib/query/query-state";

import {
  formatDateTime,
} from "@/lib/formatters";

import {
  isApiError,
} from "@/lib/api/errors";

import {
  isValidManagedUserId,
  isValidAccountStatus,
  type ManagedAccountRole,
} from "@/lib/users/admin-user-management";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

// =====================================
// User Detail Dialog Properties
// =====================================

interface AdminUserDetailDialogProps {
  userId: string;

  role: ManagedAccountRole;

  scope: ProtectedQueryScope;

  disabled?: boolean;
}

interface UserDetailContentProps {
  userId: string;

  role: ManagedAccountRole;

  scope: ProtectedQueryScope;
}

// =====================================
// Account Information Field
// =====================================

function DetailField({
  label,

  children,
}: {
  label: string;

  children: ReactNode;
}) {
  return (
    <div className="min-w-0 space-y-1 rounded-xl border p-4">
      <p className="text-xs text-muted-foreground">
        {label}
      </p>

      <div className="wrap-break-word text-sm font-medium">
        {children}
      </div>
    </div>
  );
}

// =====================================
// User Detail Loading State
// =====================================

function UserDetailSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading account details"
      className="space-y-5"
    >
      <div className="flex items-center gap-4">
        <Skeleton className="size-14 shrink-0 rounded-full" />

        <div className="flex-1 space-y-2">
          <Skeleton className="h-5 w-40 max-w-full" />

          <Skeleton className="h-4 w-56 max-w-full" />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {Array.from(
          { length: 6 },
          (_, index) => (
            <div
              key={index}
              className="space-y-3 rounded-xl border p-4"
            >
              <Skeleton className="h-3 w-24" />

              <Skeleton className="h-5 w-full" />
            </div>
          )
        )}
      </div>
    </div>
  );
}

// =====================================
// Protected Account Details
// =====================================

function UserDetailContent({
  userId,

  role,

  scope,
}: UserDetailContentProps) {
  const query =
    useAdminUser(
      scope,
      userId
    );

  const state =
    resolveQueryState(query);

  function refresh() {
    if (!query.isFetching) {
      void query.refetch();
    }
  }

  if (state.status === "loading") {
    return <UserDetailSkeleton />;
  }

  if (
    query.isError &&
    isApiError(query.error) &&
    (
      query.error.status === 401 ||
      query.error.status === 403 ||
      query.error.status === 404
    )
  ) {
    return (
      <ErrorState
        title="Account unavailable"
        description="The requested account is unavailable or cannot be accessed by the current session."
      />
    );
  }

  if (
    state.status === "error" ||
    state.status === "pending" ||
    state.status === "empty"
  ) {
    return (
      <ErrorState
        title="Unable to load account details"
        description={
          state.status === "error"
            ? state.message
            : "Account information is currently unavailable."
        }
        action={
          <Button
            type="button"
            variant="outline"
            disabled={query.isFetching}
            onClick={refresh}
          >
            <RefreshCw className="size-4" />

            Try Again
          </Button>
        }
      />
    );
  }

  const user = state.data;

  if (
    !user ||
    user.userId !== userId ||
    user.role !== role ||
    !isValidAccountStatus(
      user.accountStatus
    )
  ) {
    return (
      <ErrorState
        title="Invalid account information"
        description="The returned account does not match the selected management account."
      />
    );
  }

  return (
    <div className="min-w-0 space-y-5">

      {/* Refresh Warning */}

      {state.refreshError && (
        <div
          role="alert"
          className="space-y-3 rounded-xl bg-warning-muted p-4"
        >
          <p className="text-xs text-warning">
            Account information could not be
            refreshed. Previously loaded
            information is displayed.
          </p>

          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={query.isFetching}
            onClick={refresh}
          >
            Retry
          </Button>
        </div>
      )}

      {/* Account Identity */}

      <div className="flex min-w-0 items-start gap-4 rounded-2xl border bg-muted/30 p-5">
        <UserAvatar
          name={user.name}
          imageUrl={user.image}
          size="lg"
        />

        <div className="min-w-0 flex-1 space-y-2">
          <h3 className="wrap-break-word text-lg font-semibold">
            {user.name}
          </h3>

          <p className="wrap-break-word text-sm text-muted-foreground">
            {user.email}
          </p>

          <div className="flex flex-wrap gap-2">
            <RoleBadge role={user.role} />

            <AccountStatusBadge
              status={user.accountStatus}
            />
          </div>
        </div>
      </div>

      {/* Account Information */}

      <div className="grid gap-3 sm:grid-cols-2">
        <DetailField label="Email address">
          <div className="flex items-start gap-2">
            <Mail
              className="mt-0.5 size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />

            <span className="min-w-0 wrap-break-word">
              {user.email}
            </span>
          </div>
        </DetailField>

        <DetailField label="Phone number">
          <div className="flex items-center gap-2">
            <Phone
              className="size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />

            {user.phone || "Not provided"}
          </div>
        </DetailField>

        <DetailField label="Email verification">
          <div className="flex items-center gap-2">
            <ShieldCheck
              className={
                user.emailVerified
                  ? "size-4 text-success"
                  : "size-4 text-muted-foreground"
              }
              aria-hidden="true"
            />

            {user.emailVerified
              ? "Verified"
              : "Not verified"}
          </div>
        </DetailField>

        <DetailField label="Account status">
          <AccountStatusBadge
            status={user.accountStatus}
          />
        </DetailField>

        <DetailField label="Account created">
          <div className="flex items-start gap-2">
            <CalendarDays
              className="mt-0.5 size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />

            {formatDateTime(
              user.createdAt
            )}
          </div>
        </DetailField>

        <DetailField label="Last updated">
          {formatDateTime(
            user.updatedAt
          )}
        </DetailField>

        <div className="sm:col-span-2">
          <DetailField label="User identifier">
            <div className="flex items-start gap-2">
              <Fingerprint
                className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />

              <span className="min-w-0 break-all font-mono text-xs">
                {user.userId}
              </span>
            </div>
          </DetailField>
        </div>
      </div>

      <div className="flex justify-end">
        <Button
          type="button"
          variant="outline"
          disabled={query.isFetching}
          onClick={refresh}
        >
          <RefreshCw
            className={
              query.isFetching
                ? "size-4 motion-safe:animate-spin"
                : "size-4"
            }
            aria-hidden="true"
          />

          Refresh Account
        </Button>
      </div>
    </div>
  );
}

// =====================================
// Administrator User Detail Dialog
// =====================================

export function AdminUserDetailDialog({
  userId,

  role,

  scope,

  disabled = false,
}: AdminUserDetailDialogProps) {
  const [open, setOpen] =
    useState(false);

  const validId =
    isValidManagedUserId(userId);

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (
          nextOpen &&
          (disabled || !validId)
        ) {
          return;
        }

        setOpen(nextOpen);
      }}
    >
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={disabled || !validId}
        >
          <Eye
            className="size-4"
            aria-hidden="true"
          />

          Details
        </Button>
      </DialogTrigger>

      <DialogContent
        className="
          max-h-[85dvh]
          max-w-[calc(100%-2rem)]
          overflow-y-auto
          sm:max-w-2xl
        "
      >
        <DialogHeader>
          <DialogTitle>
            {role === "operator"
              ? "Operator account details"
              : "Customer account details"}
          </DialogTitle>

          <DialogDescription>
            View account identity, contact
            information and registration status.
          </DialogDescription>
        </DialogHeader>

        {open && validId && (
          <UserDetailContent
            key={`${scope.userId}:${userId}`}
            userId={userId}
            role={role}
            scope={scope}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
