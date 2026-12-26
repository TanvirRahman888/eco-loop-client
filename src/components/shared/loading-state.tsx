
import { LoaderCircle } from "lucide-react";

import { cn } from "@/lib/utils";

// =====================================
// Loading State Props
// =====================================

interface LoadingStateProps {
  title?: string;

  description?: string;

  size?: "sm" | "md" | "lg";

  className?: string;
}

// =====================================
// Loading Size Configuration
// =====================================

const loadingSizes = {
  sm: {
    container: "min-h-24 py-6",
    icon: "size-5",
  },

  md: {
    container: "min-h-48 py-10",
    icon: "size-8",
  },

  lg: {
    container: "min-h-80 py-16",
    icon: "size-10",
  },
} as const;

// =====================================
// Loading State
// =====================================

export function LoadingState({
  title = "Loading...",

  description,

  size = "md",

  className,
}: LoadingStateProps) {
  const styles = loadingSizes[size];

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex flex-col items-center justify-center",
        "gap-3 px-6 text-center",
        styles.container,
        className
      )}
    >
      <LoaderCircle
        aria-hidden="true"
        className={cn(
          "animate-spin text-primary",
          "motion-reduce:animate-none",
          styles.icon
        )}
      />

      <p className="text-sm font-medium text-foreground">
        {title}
      </p>

      {description && (
        <p className="max-w-sm text-sm text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}
