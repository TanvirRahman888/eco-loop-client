import type {
  ReactNode,
} from "react";

import { cn } from "@/lib/utils";

// =====================================
// Request Detail Section Properties
// =====================================

interface RequestDetailSectionProps {
  id: string;

  title: string;

  description?: string;

  icon?: ReactNode;

  children: ReactNode;

  className?: string;
}

// =====================================
// Request Detail Section
// =====================================

export function RequestDetailSection({
  id,
  title,
  description,
  icon,
  children,
  className,
}: RequestDetailSectionProps) {
  return (
    <section
      aria-labelledby={id}
      className={cn(
        "min-w-0 space-y-6 rounded-2xl border bg-card p-5 shadow-sm sm:p-6",
        className
      )}
    >
      <div className="flex items-start gap-3">
        {icon && (
          <div
            aria-hidden="true"
            className="
              flex size-11 shrink-0
              items-center justify-center
              rounded-xl bg-primary/10
              text-primary [&_svg]:size-5
            "
          >
            {icon}
          </div>
        )}

        <div className="min-w-0 space-y-1">
          <h2
            id={id}
            className="text-lg font-bold"
          >
            {title}
          </h2>

          {description && (
            <p className="text-sm text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      </div>

      {children}
    </section>
  );
}