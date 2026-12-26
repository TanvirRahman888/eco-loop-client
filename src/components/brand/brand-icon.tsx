
import type { SVGProps } from "react";

import { cn } from "@/lib/utils";

// =====================================
// Brand Icon
// =====================================

export function BrandIcon({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn(
        "size-10 shrink-0",
        className
      )}
      {...props}
    >
      <rect
        width="48"
        height="48"
        rx="13"
        className="fill-primary"
      />

      <g
        className="stroke-primary-foreground"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 29C8 15 21 8 35 11C36 25 29 37 17 33" />

        <path d="M13 37L29 18" />

        <path d="M18 25L24 24" />
      </g>
    </svg>
  );
}
