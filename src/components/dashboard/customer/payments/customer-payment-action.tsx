"use client";

import { useEffect, useRef, useState } from "react";

import Link from "next/link";

import {
  Wallet,
  CreditCard,
  ShieldCheck,
  CircleCheck,
  CircleAlert,
  Clock3,
  ReceiptText,
  LoaderCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { StatusBadge } from "@/components/shared/status-badge";

import { RequestDetailSection } from "@/components/dashboard/requests/detail/request-detail-section";

import { PaymentConfirmationDialog } from "@/components/dashboard/customer/payments/payment-confirmation-dialog";

import { useCustomerPaymentMutations } from "@/hooks/mutations/use-payment-mutations";

import { isApiError } from "@/lib/api/errors";

import { formatCurrency } from "@/lib/formatters";

import {
  getCustomerPaymentEligibility,
  getPaymentInitiationErrorMessage,
  APPROVED_PAYMENT_GATEWAY_ORIGINS,
} from "@/lib/payments/payment-eligibility";

import {
  validatePaymentCheckout,
  hasMatchingPaymentAmount,
  type ExpectedPaymentCheckout,
} from "@/lib/payments/payment-checkout";

import {
  clearPendingPaymentReference,
  savePendingPaymentReference,
} from "@/lib/payments/pending-payment-storage";

import { ROUTES } from "@/config/routes";

import type { CollectionRequest } from "@/types/collection-request";

import type { ProtectedQueryScope } from "@/lib/query/query-keys";

// =====================================
// Customer Payment Action Properties
// =====================================

interface CustomerPaymentActionProps {
  request: CollectionRequest;

  scope: ProtectedQueryScope;

  disabled?: boolean;
}

// =====================================
// Checkout Submission State
// =====================================

type CheckoutSubmissionState =
  | "idle"
  | "submitting"
  | "redirecting"
  | "review-required";

// =====================================
// Customer Payment Action
// =====================================

export function CustomerPaymentAction({
  request,

  scope,

  disabled = false,
}: CustomerPaymentActionProps) {
  const { initiate } = useCustomerPaymentMutations(scope);

  // ===================================
  // Confirmation State
  // ===================================

  const [confirmation, setConfirmation] =
    useState<ExpectedPaymentCheckout | null>(null);

  const [submissionState, setSubmissionState] =
    useState<CheckoutSubmissionState>("idle");

  const [errorMessage, setErrorMessage] = useState("");

  // ===================================
  // Synchronous Submission Protection
  // ===================================

  const submissionLock = useRef(false);

  const mounted = useRef(true);

  const latestContext = useRef({
    request,

    scope,
  });

  // ===================================
  // Track Component Lifetime
  // ===================================

  useEffect(() => {
    mounted.current = true;

    return () => {
      mounted.current = false;
    };
  }, []);

  // ===================================
  // Track Latest Request Context
  // ===================================

  useEffect(() => {
    latestContext.current = {
      request,

      scope,
    };
  }, [request, scope]);

  // ===================================
  // Evaluate Payment Eligibility
  // ===================================

  const eligibility = getCustomerPaymentEligibility(
    request,

    scope,
  );

  const isSubmitting =
    initiate.isPending ||
    submissionState === "submitting" ||
    submissionState === "redirecting";

  const requiresReview = submissionState === "review-required";

  const canInitiate =
    eligibility.eligible && !disabled && !isSubmitting && !requiresReview;

  // ===================================
  // Detect Changed Confirmation Details
  // ===================================

  const confirmationChanged =
    confirmation !== null &&
    (!eligibility.eligible ||
      confirmation.requestId !== eligibility.requestId ||
      confirmation.requestNumber !== eligibility.requestNumber ||
      confirmation.userId !== scope.userId ||
      !hasMatchingPaymentAmount(
        confirmation.amount,

        eligibility.amount,
      ));

  // ===================================
  // Open Payment Confirmation
  // ===================================

  function openConfirmation() {
    if (!canInitiate || !eligibility.eligible || submissionLock.current) {
      return;
    }

    setErrorMessage("");

    setConfirmation({
      requestId: eligibility.requestId,

      requestNumber: eligibility.requestNumber,

      amount: eligibility.amount,

      userId: scope.userId,
    });
  }

  // ===================================
  // Manage Confirmation Visibility
  // ===================================

  function changeConfirmationOpen(open: boolean) {
    if (submissionLock.current || isSubmitting) {
      return;
    }

    if (!open) {
      setConfirmation(null);
    }
  }

  // ===================================
  // Require Payment Review
  // ===================================

  function requirePaymentReview(message: string) {
    if (!mounted.current) {
      return;
    }

    setErrorMessage(message);

    setSubmissionState("review-required");
  }

  // ===================================
  // Initiate Protected Checkout
  // ===================================

  async function confirmPayment(): Promise<void> {
    if (
      !confirmation ||
      submissionLock.current ||
      !canInitiate ||
      confirmationChanged
    ) {
      return;
    }

    // =================================
    // Revalidate Latest Request
    // =================================

    const current = latestContext.current;

    const currentEligibility = getCustomerPaymentEligibility(
      current.request,

      current.scope,
    );

    if (
      !currentEligibility.eligible ||
      current.scope.userId !== confirmation.userId ||
      currentEligibility.requestId !== confirmation.requestId ||
      currentEligibility.requestNumber !== confirmation.requestNumber ||
      !hasMatchingPaymentAmount(
        currentEligibility.amount,

        confirmation.amount,
      )
    ) {
      setErrorMessage(
        "The collection payment information has changed. Close this dialog and review the latest request information.",
      );

      return;
    }

    // =================================
    // Capture Confirmed Payment Details
    // =================================

    const expected = {
      ...confirmation,
    };

    submissionLock.current = true;

    setErrorMessage("");

    setSubmissionState("submitting");

    let redirectStarted = false;

    try {
      // ===============================
      // Initiate Server-Side Payment
      // ===============================

      const result = await initiate.mutateAsync({
        requestId: expected.requestId,
      });

      // ===============================
      // Prevent Navigation After Unmount
      // ===============================

      if (!mounted.current) {
        return;
      }

      // ===============================
      // Revalidate Account Context
      // ===============================

      const activeContext = latestContext.current;

      if (
        activeContext.scope.role !== "customer" ||
        activeContext.scope.userId !== expected.userId ||
        activeContext.request.customerId !== expected.userId ||
        activeContext.request._id.toLowerCase() !== expected.requestId
      ) {
        requirePaymentReview(
          "The active account or collection request changed during checkout. Review your payment history before continuing.",
        );

        return;
      }

      // ===============================
      // Validate Payment Response
      // ===============================

      const checkout = validatePaymentCheckout(
        result,

        expected,

        APPROVED_PAYMENT_GATEWAY_ORIGINS,
      );

      if (!checkout.success) {
        requirePaymentReview(
          `${checkout.message} A payment attempt may already exist. Review your payment history before starting another attempt.`,
        );

        return;
      }

      // ===============================
      // Check Updated Request Information
      // ===============================

      const latestRequest = activeContext.request;

      if (
        latestRequest.status !== "AWAITING_PAYMENT" ||
        latestRequest.paymentStatus === "PAID" ||
        latestRequest.requestNumber !== expected.requestNumber ||
        latestRequest.pricing.currency !== "BDT" ||
        !hasMatchingPaymentAmount(
          latestRequest.pricing.finalFee,

          expected.amount,
        )
      ) {
        requirePaymentReview(
          "The collection payment information changed during initialization. Review the latest payment record before continuing.",
        );

        return;
      }

      // ===============================
      // Save Temporary Payment Reference
      // ===============================

      clearPendingPaymentReference(expected.userId);

      const referenceSaved = savePendingPaymentReference(checkout.reference);

      if (!referenceSaved) {
        // Best-effort cleanup prevents an
        // older reference from being used
        // for the new payment attempt.

        clearPendingPaymentReference(expected.userId);
      }

      // Browser storage is a recovery aid,
      // not payment authorization.
      //
      // Continue with the validated gateway
      // destination. Payment history remains
      // available if recovery is unavailable.


      // ===============================
      // Redirect To Approved Gateway
      // ===============================

      setSubmissionState("redirecting");

      window.location.assign(checkout.gatewayPageUrl);

      redirectStarted = true;
    } catch (error: unknown) {
      const status = isApiError(error) ? error.status : undefined;

      requirePaymentReview(getPaymentInitiationErrorMessage(status));
    } finally {
      if (!redirectStarted) {
        submissionLock.current = false;
      }
    }
  }

  // ===================================
  // Payment Status Presentation
  // ===================================

  const isPaid = request.paymentStatus === "PAID";

  const isPending = request.paymentStatus === "PENDING";

  const isFailed = request.paymentStatus === "FAILED";

  const showAmount =
    request.pricing.finalFee !== null &&
    Number.isFinite(request.pricing.finalFee) &&
    request.pricing.finalFee >= 0;

  // ===================================
  // Customer Payment Interface
  // ===================================

  return (
    <RequestDetailSection
      id="customer-payment-action-heading"
      title="Collection payment"
      description="Manage payment for this collection request"
      icon={<Wallet />}
    >
      {/* Recorded Payment Status */}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm font-medium">Payment status</span>

        <StatusBadge kind="payment" status={request.paymentStatus} />
      </div>

      {/* Confirmed Collection Fee */}

      <div className="space-y-2 rounded-xl border bg-muted/30 p-4">
        <p className="text-xs text-muted-foreground">Final collection fee</p>

        <p className="break-all text-2xl font-bold tracking-tight tabular-nums">
          {showAmount
            ? formatCurrency(request.pricing.finalFee)
            : "Not confirmed"}
        </p>

        <p className="text-xs text-muted-foreground">
          Server-calculated amount in BDT
        </p>
      </div>

      {/* Payment Review Warning */}

      {requiresReview ? (
        <div
          role="alert"
          className="
            space-y-3 rounded-xl
            border border-amber-500/25
            bg-warning-muted p-4
          "
        >
          <div className="flex items-start gap-3">
            <CircleAlert
              className="mt-0.5 size-5 shrink-0 text-warning"
              aria-hidden="true"
            />

            <div className="space-y-2">
              <p className="text-sm font-semibold">Payment review required</p>

              <p className="text-xs leading-relaxed text-muted-foreground">
                {errorMessage}
              </p>
            </div>
          </div>
        </div>
      ) : isSubmitting ? (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-3 rounded-xl bg-muted/40 p-4"
        >
          <LoaderCircle
            className="mt-0.5 size-5 shrink-0 motion-safe:animate-spin"
            aria-hidden="true"
          />

          <div className="space-y-1">
            <p className="text-sm font-medium">
              {submissionState === "redirecting"
                ? "Opening payment gateway"
                : "Preparing payment session"}
            </p>

            <p className="text-xs text-muted-foreground">
              Avoid starting another payment while this attempt is being
              processed.
            </p>
          </div>
        </div>
      ) : isPaid ? (
        <div className="flex items-start gap-3 rounded-xl bg-success-muted p-4">
          <CircleCheck
            className="mt-0.5 size-5 shrink-0 text-success"
            aria-hidden="true"
          />

          <div className="space-y-1">
            <p className="text-sm font-semibold text-success">
              Payment recorded as paid
            </p>

            <p className="text-xs leading-relaxed text-muted-foreground">
              Your collection request is recorded as paid. Open your payment
              history to review transaction verification.
            </p>
          </div>
        </div>
      ) : isPending ? (
        <div className="flex items-start gap-3 rounded-xl bg-warning-muted p-4">
          <Clock3
            className="mt-0.5 size-5 shrink-0 text-warning"
            aria-hidden="true"
          />

          <div className="space-y-1">
            <p className="text-sm font-semibold">Payment pending</p>

            <p className="text-xs leading-relaxed text-muted-foreground">
              A payment attempt already exists. Check its recorded outcome
              before attempting another payment.
            </p>
          </div>
        </div>
      ) : eligibility.eligible ? (
        <div className="space-y-4">
          {/* Previous Attempt Warning */}

          {isFailed && (
            <div className="flex items-start gap-3 rounded-xl bg-warning-muted p-4">
              <CircleAlert
                className="mt-0.5 size-5 shrink-0 text-warning"
                aria-hidden="true"
              />

              <div className="space-y-1">
                <p className="text-sm font-medium">Previous payment attempt</p>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  The previous attempt was unsuccessful. A new attempt is
                  subject to backend reconciliation and eligibility checks.
                </p>
              </div>
            </div>
          )}

          {/* Gateway Information */}

          <div className="flex items-start gap-3 rounded-xl bg-primary/5 p-4">
            <ShieldCheck
              className="mt-0.5 size-5 shrink-0 text-primary"
              aria-hidden="true"
            />

            <div className="space-y-1">
              <p className="text-sm font-medium">Online payment</p>

              <p className="text-xs leading-relaxed text-muted-foreground">
                Continue to the SSLCOMMERZ hosted payment gateway. EcoLoop
                verifies the final payment outcome through its backend.
              </p>
            </div>
          </div>

          {/* Initiate Payment Button */}

          <Button
            type="button"
            className="h-auto min-h-11 w-full whitespace-normal rounded-xl"
            disabled={!canInitiate}
            onClick={openConfirmation}
          >
            <CreditCard className="size-4 shrink-0" aria-hidden="true" />

            <span className="wrap-break-word">
              {eligibility.isRetry
                ? "Request New Payment"
                : `Pay ${formatCurrency(eligibility.amount)} Now`}
            </span>
          </Button>

          {disabled && (
            <p className="text-xs text-muted-foreground">
              Refresh the collection request before continuing with payment.
            </p>
          )}
        </div>
      ) : (
        <div className="rounded-xl bg-muted/40 p-4">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {eligibility.message}
          </p>
        </div>
      )}

      {/* Payment History */}

      <Button asChild variant="outline" className="w-full rounded-xl">
        <Link href={ROUTES.customer.payments}>
          <ReceiptText className="size-4" aria-hidden="true" />
          View Payment History
        </Link>
      </Button>

      {/* Payment Confirmation Dialog */}

      {confirmation && (
        <PaymentConfirmationDialog
          open={true}
          requestNumber={confirmation.requestNumber}
          amount={confirmation.amount}
          isSubmitting={isSubmitting}
          disabled={disabled || requiresReview || confirmationChanged}
          errorMessage={
            errorMessage ||
            (confirmationChanged && !isSubmitting
              ? "The collection payment details have changed. Close this dialog and review the updated information."
              : undefined)
          }
          onOpenChange={changeConfirmationOpen}
          onConfirm={() => {
            void confirmPayment();
          }}
        />
      )}
    </RequestDetailSection>
  );
}
