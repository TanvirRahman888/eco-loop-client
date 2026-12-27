"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { useSearchParams } from "next/navigation";

import { useQueryClient } from "@tanstack/react-query";

import { AuthGuard } from "@/components/auth/auth-guard";

import { PaymentResultCard } from "@/components/payment/result/payment-result-card";

import { PaymentResultActions } from "@/components/payment/result/payment-result-actions";

import { PaymentResultSkeleton } from "@/components/payment/result/payment-result-skeleton";

import { useCustomerPayment } from "@/hooks/queries/use-payments";

import { useAuth } from "@/hooks/use-auth";

import { isApiError } from "@/lib/api/errors";

import { QUERY_KEYS, type ProtectedQueryScope } from "@/lib/query/query-keys";

import { getPendingPaymentReference } from "@/lib/payments/pending-payment-storage";

import {
  parsePaymentReturnInformation,
  isUsablePaymentResultReference,
  matchesPaymentResultReference,
  resolvePaymentResultOutcome,
  isTerminalPaymentResult,
  hasPaymentReturnMismatch,
  getPaymentResultErrorMessage,
  PAYMENT_RESULT_REFRESH_COOLDOWN,
  type BrowserPaymentResultStatus,
} from "@/lib/payments/payment-result-management";

import type { PendingPaymentReference } from "@/types/payment";

// =====================================
// Browser Hydration Snapshot
// =====================================

function subscribeToHydration(): () => void {
  return () => {};
}

function getBrowserSnapshot(): boolean {
  return true;
}

function getServerSnapshot(): boolean {
  return false;
}

// =====================================
// Resolved Payment Properties
// =====================================

interface ResolvedPaymentResultProps {
  scope: ProtectedQueryScope;

  reference: PendingPaymentReference;

  browserStatus: BrowserPaymentResultStatus | null;
}

// =====================================
// Protected Payment Result
// =====================================

function ResolvedPaymentResult({
  scope,

  reference,

  browserStatus,
}: ResolvedPaymentResultProps) {
  const queryClient = useQueryClient();

  const query = useCustomerPayment(
    scope,

    reference.paymentId,

    {
      verifyLatest: true,
    },
  );

  // ===================================
  // Manual Refresh Protection
  // ===================================

  const refreshLock = useRef(false);

  const cooldownTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isCoolingDown, setIsCoolingDown] = useState(false);

  const synchronizedResult = useRef<string | null>(null);

  // ===================================
  // Clear Refresh Timer On Unmount
  // ===================================

  useEffect(() => {
    return () => {
      if (cooldownTimer.current) {
        clearTimeout(cooldownTimer.current);
      }
    };
  }, []);

  // ===================================
  // Require Fresh Query Verification
  // ===================================

  const hasFreshRecord =
    query.isFetchedAfterMount &&
    query.isSuccess &&
    query.fetchStatus === "idle" &&
    !query.isError &&
    query.data !== undefined;

  const payment =
    hasFreshRecord &&
    query.data &&
    matchesPaymentResultReference(
      query.data,

      reference,
    )
      ? query.data
      : null;

  const outcome = payment
    ? resolvePaymentResultOutcome(
        payment,

        reference,
      )
    : "unavailable";

  // ===================================
  // Synchronize Related Query Caches
  // ===================================

  useEffect(() => {
    if (!payment || !isTerminalPaymentResult(outcome)) {
      return;
    }

    const resultKey = `${payment.paymentId}:${payment.updatedAt}:${outcome}`;

    if (synchronizedResult.current === resultKey) {
      return;
    }

    synchronizedResult.current = resultKey;

    const keys = QUERY_KEYS.protected.forScope(scope);

    void Promise.all([
      queryClient.invalidateQueries({
        queryKey: keys.payments.all,

        refetchType: "none",
      }),

      queryClient.invalidateQueries({
        queryKey: keys.requests.all,

        refetchType: "none",
      }),

      queryClient.invalidateQueries({
        queryKey: keys.dashboard.all,

        refetchType: "none",
      }),

      queryClient.invalidateQueries({
        queryKey: keys.notifications.all,

        refetchType: "none",
      }),
    ]);
  }, [outcome, payment, queryClient, scope]);

  // =====================================
  // Refresh Payment Status
  // =====================================

  async function refreshPayment(): Promise<void> {
    if (refreshLock.current || isCoolingDown || query.fetchStatus !== "idle") {
      return;
    }

    refreshLock.current = true;

    setIsCoolingDown(true);

    cooldownTimer.current = setTimeout(() => {
      refreshLock.current = false;

      cooldownTimer.current = null;

      setIsCoolingDown(false);
    }, PAYMENT_RESULT_REFRESH_COOLDOWN);

    try {
      await query.refetch({
        cancelRefetch: false,

        throwOnError: false,
      });
    } catch {
      // The query's error state controls
      // payment verification presentation.
      //
      // Do not automatically retry.
    }
  }

  // ===================================
  // Authorization And Verification Error
  // ===================================

  if (query.isError) {
    const status = isApiError(query.error) ? query.error.status : undefined;

    const isAccessError = status === 401 || status === 403 || status === 404;

    return (
      <PaymentResultCard
        outcome="unavailable"
        description={getPaymentResultErrorMessage(status)}
        warning="Do not initiate another payment solely because this verification request was unsuccessful."
      >
        <PaymentResultActions
          canRefresh={!isAccessError}
          isRefreshing={query.fetchStatus === "fetching"}
          isCoolingDown={isCoolingDown}
          onRefresh={() => {
            void refreshPayment();
          }}
        />
      </PaymentResultCard>
    );
  }

  // ===================================
  // Initial Fresh Verification
  // ===================================

  if (query.isFetching || query.isLoading) {
    return <PaymentResultSkeleton />;
  }

  // ===================================
  // Paused Or Unconfirmed Query
  // ===================================

  if (
    !query.isFetchedAfterMount ||
    query.isPending ||
    query.fetchStatus === "paused"
  ) {
    return (
      <PaymentResultCard
        outcome="unavailable"
        description="A fresh payment record has not yet been retrieved."
        warning={
  query.fetchStatus === "paused"
    ? "Payment verification is waiting for a network connection. Reconnect to continue checking your payment. Do not start another payment based on this page."
    : "Check your connection and refresh the payment status. The browser return status is not proof of payment."
}
      >
        <PaymentResultActions
          canRefresh={true}
          isRefreshing={query.isFetching}
          isCoolingDown={isCoolingDown || query.fetchStatus === "paused"}
          onRefresh={() => {
            void refreshPayment();
          }}
        />
      </PaymentResultCard>
    );
  }

  // ===================================
  // Invalid Or Conflicting Record
  // ===================================

  if (!payment) {
    return (
      <PaymentResultCard
        outcome="unavailable"
        description="The returned payment information does not match the recovered checkout reference."
        warning="Review your payment history to identify the correct transaction before taking further action."
      >
        <PaymentResultActions
          canRefresh={true}
          isCoolingDown={isCoolingDown}
          onRefresh={() => {
            void refreshPayment();
          }}
        />
      </PaymentResultCard>
    );
  }

  // ===================================
  // Browser Return Hint Comparison
  // ===================================

  const browserMismatch = hasPaymentReturnMismatch(
    browserStatus,

    outcome,
  );

  const warning = browserMismatch
    ? "The browser return status differs " +
      "from the recovered backend record. " +
      "The displayed outcome describes " +
      "the backend record."
    : browserStatus === "error"
      ? "The gateway return reported a " +
        "processing error. The displayed " +
        "information comes from a fresh " +
        "backend payment query."
      : !browserStatus
        ? "No recognized gateway return " +
          "status was provided. The " +
          "displayed information describes " +
          "the recovered payment record."
        : undefined;

  // ===================================
  // Confirmed Payment Record Interface
  // ===================================

  return (
    <PaymentResultCard outcome={outcome} payment={payment} warning={warning}>
      <PaymentResultActions
        requestId={payment.requestId}
        canRefresh={outcome === "pending" || outcome === "review-required"}
        isRefreshing={query.isFetching}
        isCoolingDown={isCoolingDown}
        onRefresh={() => {
          void refreshPayment();
        }}
      />
    </PaymentResultCard>
  );
}

// =====================================
// Payment Reference Recovery Properties
// =====================================

interface PaymentReferenceRecoveryProps {
  scope: ProtectedQueryScope;

  browserStatus: BrowserPaymentResultStatus | null;
}

// =====================================
// Recover Pending Checkout Reference
// =====================================

function PaymentReferenceRecovery({
  scope,

  browserStatus,
}: PaymentReferenceRecoveryProps) {
  // This component mounts only after
  // browser hydration is complete.

  const [reference] = useState<PendingPaymentReference | null>(() =>
    getPendingPaymentReference(scope.userId),
  );

  if (
    !isUsablePaymentResultReference(
      reference,

      scope.userId,
    )
  ) {
    return (
      <PaymentResultCard
        outcome="unavailable"
        description="No valid checkout reference was found for your current account and browser tab."
        warning="Your payment may still have been recorded. Open payment history to locate the transaction. Do not start another payment based on this page alone."
      >
        <PaymentResultActions />
      </PaymentResultCard>
    );
  }

  return (
    <ResolvedPaymentResult
      key={`${scope.userId}:${reference.paymentId}`}
      scope={scope}
      reference={reference}
      browserStatus={browserStatus}
    />
  );
}

// =====================================
// Authenticated Payment Result Content
// =====================================

function PaymentResultContent() {
  const searchParams = useSearchParams();

  const {
    user,

    scope,

    isAuthenticated,

    isLoading,
  } = useAuth();

  const hydrated = useSyncExternalStore(
    subscribeToHydration,

    getBrowserSnapshot,

    getServerSnapshot,
  );

  // ===================================
  // Wait For Browser And Auth Session
  // ===================================

  if (!hydrated || isLoading) {
    return <PaymentResultSkeleton />;
  }

  // ===================================
  // Validate Protected Customer Scope
  // ===================================

  if (
    !isAuthenticated ||
    !user ||
    !scope ||
    user.role !== "customer" ||
    scope.role !== "customer" ||
    scope.userId !== user.userId
  ) {
    return (
      <PaymentResultCard
        outcome="unavailable"
        description="A verified customer account is required to access payment information."
      />
    );
  }

  // ===================================
  // Parse Browser Return Information
  // ===================================

  const browserReturn = parsePaymentReturnInformation(searchParams.toString());

  return (
    <PaymentReferenceRecovery
      key={`${scope.role}:${scope.userId}:${searchParams.toString()}`}
      scope={scope}
      browserStatus={browserReturn.valid ? browserReturn.status : null}
    />
  );
}

// =====================================
// Protected Payment Result Page Content
// =====================================

export function PaymentResult() {
  return (
    <AuthGuard roles={["customer"]}>
      <PaymentResultContent />
    </AuthGuard>
  );
}
