
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

// =====================================
// Section Heading Props
// =====================================

interface SectionHeadingProps {
  title: string;

  description?: string;

  eyebrow?: string;

  align?: "left" | "center";

  as?: "h1" | "h2" | "h3";

  id?: string;

  action?: ReactNode;

  className?: string;
}

// =====================================
// Section Heading
// =====================================

export function SectionHeading({
  title,

  description,

  eyebrow,

  align = "left",

  as: Heading = "h2",

  id,

  action,

  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-4",
        align === "center"
          ? "items-center text-center"
          : "items-start text-left sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <div className="min-w-0 space-y-3">
        {eyebrow && (
          <span className="inline-flex rounded-full bg-accent px-3 py-1 text-xs font-semibold tracking-wide text-accent-foreground">
            {eyebrow}
          </span>
        )}

        <Heading
          id={id}
          className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
        >
          {title}
        </Heading>

        {description && (
          <p
            className={cn(
              "max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base",
              align === "center" && "mx-auto"
            )}
          >
            {description}
          </p>
        )}
      </div>

      {action && (
        <div className="shrink-0">
          {action}
        </div>
      )}
    </div>
  );
}
