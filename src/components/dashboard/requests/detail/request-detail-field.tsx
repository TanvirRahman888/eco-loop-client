import type {
  ReactNode,
} from "react";

import { cn } from "@/lib/utils";

// =====================================
// Detail Field Properties
// =====================================

interface RequestDetailFieldProps {
  label: string;

  value?: ReactNode;

  className?: string;
}

// =====================================
// Detail Information Field
// =====================================

export function RequestDetailField({
  label,
  value,
  className,
}: RequestDetailFieldProps) {
  return (
    <div
      className={cn(
        "min-w-0 space-y-1.5",
        className
      )}
    >
      <dt className="text-xs font-medium text-muted-foreground">
        {label}
      </dt>

      <dd className="wrap-break-word whitespace-pre-wrap text-sm font-medium leading-relaxed">
        {value === null ||
        value === undefined ||
        value === ""
          ? "—"
          : value}
      </dd>
    </div>
  );
}