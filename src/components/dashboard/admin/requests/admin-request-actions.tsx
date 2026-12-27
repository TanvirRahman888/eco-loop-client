
"use client";

import {
  ShieldCheck,
  Info,
} from "lucide-react";

import {
  AdminRequestActionDialog,
  type AdminActionSubmission,
} from "@/components/dashboard/admin/requests/admin-request-action-dialog";

import {
  getAvailableAdminActions,
  isTerminalRequestStatus,
} from "@/lib/collection/admin-collection";

import type {
  CollectionRequest,
} from "@/types/collection-request";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

// =====================================
// Administrator Action Panel Props
// =====================================

interface AdminRequestActionsProps {
  request: CollectionRequest;

  scope: ProtectedQueryScope;

  disabled?: boolean;

  onConfirm: (
    submission: AdminActionSubmission
  ) => Promise<void>;

  onFailure?: () => void;
}

// =====================================
// Administrator Request Actions
// =====================================

export function AdminRequestActions({
  request,

  scope,

  disabled = false,

  onConfirm,

  onFailure,
}: AdminRequestActionsProps) {
  const actions =
    getAvailableAdminActions(request);

  const isTerminal =
    isTerminalRequestStatus(
      request.status
    );

  return (
    <section
      aria-labelledby="admin-request-actions-heading"
      className="
        min-w-0 space-y-5
        rounded-2xl border bg-card p-5
      "
    >
      {/* Section Header */}

      <div className="flex items-start gap-3">
        <div
          className="
            flex size-10 shrink-0
            items-center justify-center
            rounded-xl bg-emerald-500/10
            text-emerald-700
            dark:text-emerald-400
          "
        >
          <ShieldCheck
            className="size-5"
            aria-hidden="true"
          />
        </div>

        <div className="space-y-1">
          <h2
            id="admin-request-actions-heading"
            className="font-semibold"
          >
            Administrator actions
          </h2>

          <p className="text-xs leading-relaxed text-muted-foreground">
            Review and manage this collection
            request according to its current status.
          </p>
        </div>
      </div>

      {/* Available Administrative Actions */}

      {actions.length > 0 ? (
        <div className="space-y-3">
          {actions.map((action) => (
            <AdminRequestActionDialog
              key={action}
              action={action}
              request={request}
              scope={scope}
              disabled={disabled}
              onConfirm={onConfirm}
              onFailure={onFailure}
            />
          ))}

          <p className="text-xs leading-relaxed text-muted-foreground">
            Administrative actions are recorded
            in the request status history.
          </p>
        </div>
      ) : (
        <div
          className="
            flex items-start gap-3
            rounded-xl bg-muted/50 p-4
          "
        >
          <Info
            className="mt-0.5 size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />

          <p className="text-xs leading-relaxed text-muted-foreground">
            {isTerminal
              ? "This request has reached a terminal status. No further administrative actions are available."
              : "No administrative actions are currently available for this request status."}
          </p>
        </div>
      )}

      {/* Temporary Action Restriction */}

      {disabled && actions.length > 0 && (
        <p
          role="status"
          className="rounded-lg bg-warning-muted p-3 text-xs text-warning"
        >
          Actions are temporarily unavailable
          while request information is being
          updated or refreshed.
        </p>
      )}
    </section>
  );
}
