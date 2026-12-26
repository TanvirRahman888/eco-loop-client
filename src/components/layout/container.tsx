
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

// =====================================
// Container Width Configuration
// =====================================

const containerSizes = {
  sm: "max-w-xl",

  md: "max-w-3xl",

  lg: "max-w-5xl",

  xl: "max-w-7xl",

  full: "max-w-none",
} as const;

// =====================================
// Container Props
// =====================================

interface ContainerProps
  extends ComponentProps<"div"> {
  size?: keyof typeof containerSizes;
}

// =====================================
// Responsive Container
// =====================================

export function Container({
  size = "xl",

  className,

  children,

  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full min-w-0",
        "px-4 sm:px-6 lg:px-8",
        containerSizes[size],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
