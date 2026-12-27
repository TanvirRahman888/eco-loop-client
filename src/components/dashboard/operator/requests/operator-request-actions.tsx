"use client";

import {
  ShieldCheck,
  Clock,
  Info,
} from "lucide-react";

import {
  RequestDetailSection,
} from "@/components/dashboard/requests/detail/request-detail-section";

import {
  ScheduleRequestDialog,
} from "@/components/dashboard/operator/requests/schedule-request-dialog";

import {
  CollectWasteDialog,
} from "@/components/dashboard/operator/requests/collect-waste-dialog";

import {
  ConfirmFinalFeeDialog,
} from "@/components/dashboard/operator/requests/confirm-final-fee-dialog";

import {
  ProcessRecyclingDialog,
} from "@/components/dashboard/operator/requests/process-recycling-dialog";

import {
  CompleteRequestDialog,
} from "@/components/dashboard/operator/requests/complete-request-dialog";

import {
  canSchedulePickup,
  canRecordCollection,
} from "@/lib/collection/operator-collection";

import {
  canConfirmFinalFee,
  canProcessRecycling,
  canCompleteRequest,
} from "@/lib/collection/operator-recycling";

import {
  isTerminalRequestStatus,
} from "@/lib/collection/collection-detail";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

import type {
  CollectionRequest,
  ScheduleCollectionRequestInput,
  CollectWasteInput,
} from "@/types/collection-request";

import type {
  ProcessRecyclingInput,
  CompleteCollectionRequestInput,
} from "@/types/recycling";

// =====================================
// Operator Request Action Properties
// =====================================

interface OperatorRequestActionsProps {
  request: CollectionRequest;

  scope: ProtectedQueryScope;

  disabled?: boolean;

  onSchedule: (
    input: ScheduleCollectionRequestInput
  ) => Promise<void>;

  onCollect: (
    input: CollectWasteInput
  ) => Promise<void>;

  onConfirmFee: () => Promise<void>;

  onProcessRecycling: (
    input: ProcessRecyclingInput
  ) => Promise<void>;

  onComplete: (
    input: CompleteCollectionRequestInput
  ) => Promise<void>;

  onFailure?: () => void;
}

// =====================================
// Operator Request Actions
// =====================================

export function OperatorRequestActions({
  request,
  scope,
  disabled = false,
  onSchedule,
  onCollect,
  onConfirmFee,
  onProcessRecycling,
  onComplete,
  onFailure,
}: OperatorRequestActionsProps) {
  const operatorId =
    scope.userId;

  const canSchedule =
    canSchedulePickup(
      request,
      operatorId
    );

  const canCollect =
    canRecordCollection(
      request,
      operatorId
    );

  const canConfirm =
    canConfirmFinalFee(
      request,
      operatorId
    );

  const canRecycle =
    canProcessRecycling(
      request,
      operatorId
    );

  const canComplete =
    canCompleteRequest(
      request,
      operatorId
    );

  const hasAction =
    canSchedule ||
    canCollect ||
    canConfirm ||
    canRecycle ||
    canComplete;

  if (
    isTerminalRequestStatus(
      request.status
    )
  ) {
    return null;
  }

  return (
    <RequestDetailSection
      id="operator-request-actions-heading"
      title="Operational actions"
      description="Manage the current collection stage"
      icon={<ShieldCheck />}
    >
      <div className="space-y-4">

        {/* Schedule Pickup */}

        {canSchedule && (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Confirm a pickup date
              and time with the customer.
            </p>

            <ScheduleRequestDialog
              request={request}
              disabled={disabled}
              onConfirm={onSchedule}
              onFailure={onFailure}
            />
          </div>
        )}

        {/* Record Collection */}

        {canCollect && (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Record measured waste
              weights once collection
              is complete.
            </p>

            <CollectWasteDialog
              request={request}
              disabled={disabled}
              onConfirm={onCollect}
              onFailure={onFailure}
            />
          </div>
        )}

        {/* Confirm Final Fee */}

        {canConfirm && (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Review the server-calculated
              final fee and confirm
              that the request is ready
              for customer payment.
            </p>

            <ConfirmFinalFeeDialog
              request={request}
              disabled={disabled}
              onConfirm={onConfirmFee}
              onFailure={onFailure}
            />
          </div>
        )}

        {/* Awaiting Customer Payment */}

        {request.status ===
          "AWAITING_PAYMENT" && (
            <div className="flex items-start gap-3 rounded-xl bg-muted/40 p-4">
              <Clock
                className="mt-0.5 size-5 shrink-0 text-warning"
                aria-hidden="true"
              />

              <p className="text-sm leading-relaxed text-muted-foreground">
                Waiting for the customer
                to complete payment.
                Recycling processing
                becomes available after
                payment is confirmed.
              </p>
            </div>
          )}

        {/* Process Recycling */}

        {canRecycle && (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Customer payment has
              been confirmed. Record
              recycling results for
              every collected waste item.
            </p>

            <ProcessRecyclingDialog
              scope={scope}
              request={request}
              disabled={disabled}
              onConfirm={
                onProcessRecycling
              }
              onFailure={onFailure}
            />
          </div>
        )}

        {/* Complete Collection */}

        {canComplete && (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Payment and recycling
              processing are complete.
              Confirm the final
              completion of this request.
            </p>

            <CompleteRequestDialog
              request={request}
              disabled={disabled}
              onConfirm={onComplete}
              onFailure={onFailure}
            />
          </div>
        )}

        {/* Unavailable Action */}

        {!hasAction &&
          request.status !==
            "AWAITING_PAYMENT" && (
              <div className="flex items-start gap-3 rounded-xl bg-muted/40 p-4">
                <Info
                  className="mt-0.5 size-5 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />

                <p className="text-sm leading-relaxed text-muted-foreground">
                  No operational action
                  is available in the
                  current request state.
                  Refresh the request if
                  you expect a recent update.
                </p>
              </div>
            )}

      </div>
    </RequestDetailSection>
  );
}