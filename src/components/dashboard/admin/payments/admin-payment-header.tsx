
import {
  Wallet,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { Badge } from "@/components/ui/badge";

// =====================================
// Payment Header Properties
// =====================================

interface AdminPaymentHeaderProps {
  isRefreshing?: boolean;

  onRefresh: () => void;
}

// =====================================
// Administrator Payment Header
// =====================================

export function AdminPaymentHeader({
  isRefreshing = false,

  onRefresh,
}: AdminPaymentHeaderProps) {
  return (
    <section
      className="
        flex flex-wrap items-start
        justify-between gap-5
        rounded-2xl border bg-card
        p-5 sm:p-6
      "
    >
      <div className="flex min-w-0 items-start gap-4">
        <div
          className="
            flex size-12 shrink-0
            items-center justify-center
            rounded-xl bg-emerald-500/10
            text-emerald-700
            dark:text-emerald-400
          "
        >
          <Wallet
            className="size-6"
            aria-hidden="true"
          />
        </div>

        <div className="min-w-0 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Payment Management
            </h1>

            <Badge variant="outline">
              Read-only
            </Badge>
          </div>

          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Monitor collection payment attempts,
            verified transactions and payment
            gateway information.
          </p>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck
              className="size-4 shrink-0 text-primary"
              aria-hidden="true"
            />

            Payment outcomes are controlled
            by the verified backend workflow.
          </div>
        </div>
      </div>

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
    </section>
  );
}
