
import type { ReactNode } from "react";

import { Inbox } from "lucide-react";

import { cn } from "@/lib/utils";

// =====================================
// Empty State Props
// =====================================

interface EmptyStateProps {
  title: string;

  description?: string;

  icon?: ReactNode;

  action?: ReactNode;

  className?: string;
}

// =====================================
// Empty State
// =====================================

export function EmptyState({
  title,
  description,
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center",
        "rounded-xl border border-dashed bg-card",
        "px-6 py-12 text-center sm:py-16",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground"
      >
        {icon ?? <Inbox className="size-7" />}
      </div>

      <h2 className="text-lg font-semibold tracking-tight text-foreground">
        {title}
      </h2>

      {description && (
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}

      {action && (
        <div className="mt-6">
          {action}
        </div>
      )}
    </div>
  );
}
