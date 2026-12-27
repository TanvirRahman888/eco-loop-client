import Link from "next/link";

import {
  ClipboardList,
  ClipboardPlus,
  RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";

// =====================================
// Request List Header Properties
// =====================================

interface RequestListHeaderProps {
  title: string;

  description: string;

  createRequestHref?: string;

  isRefreshing?: boolean;

  onRefresh: () => void;
}

// =====================================
// Request List Header
// =====================================

export function RequestListHeader({
  title,
  description,
  createRequestHref,
  isRefreshing = false,
  onRefresh,
}: RequestListHeaderProps) {
  return (
    <section
      aria-labelledby="request-list-heading"
      className="
        flex flex-col gap-5
        rounded-2xl border bg-card
        p-5 shadow-sm sm:p-6
        xl:flex-row
        xl:items-center
        xl:justify-between
      "
    >
      <div className="flex items-start gap-4">
        <div
          className="
            flex size-12 shrink-0
            items-center justify-center
            rounded-xl bg-primary/10
            text-primary
          "
        >
          <ClipboardList
            className="size-6"
            aria-hidden="true"
          />
        </div>

        <div className="space-y-2">
          <h1
            id="request-list-heading"
            className="
              text-2xl font-bold
              tracking-tight sm:text-3xl
            "
          >
            {title}
          </h1>

          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="button"
          variant="outline"
          disabled={isRefreshing}
          onClick={onRefresh}
          className="rounded-xl"
        >
          <RefreshCw
            aria-hidden="true"
            className={
              isRefreshing
                ? "size-4 motion-safe:animate-spin"
                : "size-4"
            }
          />

          {isRefreshing
            ? "Refreshing..."
            : "Refresh"}
        </Button>

        {createRequestHref && (
          <Button
            asChild
            className="rounded-xl"
          >
            <Link href={createRequestHref}>
              <ClipboardPlus
                className="size-4"
                aria-hidden="true"
              />

              New Request
            </Link>
          </Button>
        )}
      </div>
    </section>
  );
}