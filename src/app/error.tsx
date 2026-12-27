
"use client";

import {
  useTransition,
} from "react";

import Link from "next/link";

import {
  CircleAlert,
  RefreshCw,
  House,
  LoaderCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { ROUTES } from "@/config/routes";

// =====================================
// Application Error Properties
// =====================================

interface ApplicationErrorProps {
  error: Error & {
    digest?: string;
  };

  reset: () => void;
}

// =====================================
// Application Error Boundary
// =====================================

export default function ApplicationError({
  reset,
}: ApplicationErrorProps) {
  const [isRetrying, startTransition] =
  useTransition();

  // ===================================
  // Retry Failed Application Segment
  // ===================================

  function retryApplication() {
  if (isRetrying) {
    return;
  }

  startTransition(() => {
    reset();
  });
}

  // ===================================
  // Error Interface
  // ===================================

  return (
    <main
      id="main-content"
      className="
        flex min-h-svh items-center
        justify-center bg-background
        px-4 py-12 sm:px-6
      "
    >
      <section
        aria-labelledby="application-error-heading"
        className="
          w-full max-w-xl space-y-6
          rounded-3xl border bg-card
          p-6 text-center shadow-sm
          sm:p-10
        "
      >
        {/* Error Icon */}

        <div
          aria-hidden="true"
          className="
            mx-auto flex size-20
            items-center justify-center
            rounded-3xl bg-danger-muted
            text-destructive
          "
        >
          <CircleAlert className="size-10" />
        </div>

        {/* Error Information */}

        <div className="space-y-3">
          <h1
            id="application-error-heading"
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Something went wrong
          </h1>

          <p className="text-sm leading-relaxed text-muted-foreground">
            EcoLoop encountered an unexpected
            problem while loading this page.
            Try loading the page again or
            return to the homepage.
          </p>
        </div>

        {/* Payment Safety Notice */}

        <div className="rounded-xl border bg-muted/30 p-4 text-left">
          <p className="text-xs leading-relaxed text-muted-foreground">
            If this happened during payment
            or another account operation,
            check the recorded outcome before
            submitting the same action again.
          </p>
        </div>

        {/* Recovery Actions */}

        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            type="button"
            className="min-h-11 rounded-xl"
            disabled={isRetrying}
            onClick={retryApplication}
          >
            {isRetrying ? (
              <LoaderCircle
                className="size-4 motion-safe:animate-spin"
                aria-hidden="true"
              />
            ) : (
              <RefreshCw
                className="size-4"
                aria-hidden="true"
              />
            )}

            {isRetrying
              ? "Retrying..."
              : "Try Again"}
          </Button>

          <Button
            asChild
            variant="outline"
            className="min-h-11 rounded-xl"
          >
            <Link href={ROUTES.public.home}>
              <House
                className="size-4"
                aria-hidden="true"
              />

              Back to Home
            </Link>
          </Button>
        </div>

        <p className="text-xs text-muted-foreground">
          If the problem continues,{" "}
          <Link
            href={ROUTES.public.contact}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            contact support.
          </Link>
        </p>
      </section>
    </main>
  );
}
