
import type { ReactNode } from "react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

import { cn } from "@/lib/utils";

// =====================================
// Stat Card Props
// =====================================

interface StatCardProps {
  title: string;

  value: string | number;

  description?: string;

  icon?: ReactNode;

  tone?:
    | "default"
    | "success"
    | "warning"
    | "info"
    | "danger";

  className?: string;
}

// =====================================
// Semantic Tone Styles
// =====================================

const toneStyles = {
  default: "bg-accent text-primary",

  success: "bg-success-muted text-success",

  warning: "bg-warning-muted text-warning",

  info: "bg-info-muted text-info",

  danger: "bg-danger-muted text-destructive",
} as const;

// =====================================
// Dashboard Statistic Card
// =====================================

export function StatCard({
  title,

  value,

  description,

  icon,

  tone = "default",

  className,
}: StatCardProps) {
  return (
    <Card
      className={cn(
        "h-full min-w-0 gap-0 py-0",
        className
      )}
    >
      <CardContent className="flex h-full flex-col gap-4 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="min-w-0 text-sm font-medium text-muted-foreground">
            {title}
          </h3>

          {icon && (
            <div
              aria-hidden="true"
              className={cn(
                "flex size-11 shrink-0 items-center justify-center rounded-xl",
                "[&_svg]:size-5",
                toneStyles[tone]
              )}
            >
              {icon}
            </div>
          )}
        </div>

        <div className="min-w-0">
          <p className="wrap-break-word text-2xl font-bold tracking-tight text-foreground tabular-nums sm:text-3xl">
            {value}
          </p>

          {description && (
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
