
import Link from "next/link";

import {
  Wallet,
  RefreshCw,
  ClipboardList,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { ROUTES } from "@/config/routes";

// =====================================
// Customer Payment Header Properties
// =====================================

interface CustomerPaymentHeaderProps {
  isRefreshing?: boolean;

  onRefresh: () => void;
}

// =====================================
// Customer Payment Header
// =====================================

export function CustomerPaymentHeader({
  isRefreshing = false,

  onRefresh,
}: CustomerPaymentHeaderProps) {
  return (
    <section
      className="
        flex flex-wrap items-start
        justify-between gap-5
        rounded-2xl border bg-card
        p-5 shadow-sm sm:p-6
      "
    >
      <div className="flex min-w-0 items-start gap-4">
        <div
          className="
            flex size-12 shrink-0
            items-center justify-center
            rounded-xl bg-primary/10
            text-primary
          "
        >
          <Wallet
            className="size-6"
            aria-hidden="true"
          />
        </div>

        <div className="min-w-0 space-y-3">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            My Payments
          </h1>

          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Review your collection payments,
            transaction history and verified
            payment outcomes.
          </p>

          <div className="flex items-start gap-2 text-xs text-muted-foreground">
            <ShieldCheck
              className="mt-0.5 size-4 shrink-0 text-primary"
              aria-hidden="true"
            />

            <span>
              Payment information is retrieved
              from your authenticated EcoLoop
              account.
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          asChild
          variant="outline"
          className="rounded-xl"
        >
          <Link href={ROUTES.customer.requests}>
            <ClipboardList
              className="size-4"
              aria-hidden="true"
            />

            My Requests
          </Link>
        </Button>

        <Button
          type="button"
          variant="outline"
          disabled={isRefreshing}
          onClick={onRefresh}
          className="rounded-xl"
        >
          <RefreshCw
            className={
              isRefreshing
                ? "size-4 motion-safe:animate-spin"
                : "size-4"
            }
            aria-hidden="true"
          />

          {isRefreshing
            ? "Refreshing..."
            : "Refresh"}
        </Button>
      </div>
    </section>
  );
}
