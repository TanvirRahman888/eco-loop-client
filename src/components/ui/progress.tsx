
"use client";

import * as React from "react";

import { cn } from "cn";

import {
  Progress as ProgressPrimitive,
} from "radix-ui";

// =====================================
// Progress Component
// =====================================

function Progress({
  className,
  value,
  max = 100,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  const safeMax =
    Number.isFinite(max) && max > 0
      ? max
      : 100;

  const safeValue =
    typeof value === "number" && Number.isFinite(value)
      ? Math.min(Math.max(value, 0), safeMax)
      : null;

  const percentage =
    safeValue === null
      ? 0
      : (safeValue / safeMax) * 100;

  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={safeValue}
      max={safeMax}
      className={cn(
        "relative flex h-2 w-full items-center",
        "overflow-hidden rounded-full bg-muted",
        className
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn(
          "h-full bg-primary",
          safeValue === null
            ? "w-1/3 animate-pulse motion-reduce:animate-none"
            : "w-full shrink-0 transition-transform motion-reduce:transition-none"
        )}
        style={
          safeValue === null
            ? undefined
            : {
                transform: `translateX(-${100 - percentage}%)`,
              }
        }
      />
    </ProgressPrimitive.Root>
  );
}

export { Progress };
