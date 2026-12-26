
import type { ReactNode } from "react";

import { CircleAlert } from "lucide-react";

import { cn } from "@/lib/utils";

// =====================================
// Error State Props
// =====================================

interface ErrorStateProps {
  title?: string;

  description?: string;

  action?: ReactNode;

  className?: string;
}

// =====================================
// Error State
// =====================================

export function ErrorState({
  title = "Something went wrong",

  description =
    "We could not load this information. Please try again.",

  action,

  className,
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center",
        "rounded-xl border bg-card",
        "px-6 py-12 text-center sm:py-16",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-danger-muted text-destructive"
      >
        <CircleAlert className="size-7" />
      </div>

      <h2 className="text-lg font-semibold tracking-tight text-foreground">
        {title}
      </h2>

      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>

      {action && (
        <div className="mt-6">
          {action}
        </div>
      )}
    </div>
  );
}
