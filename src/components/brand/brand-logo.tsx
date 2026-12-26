
import Link from "next/link";

import { BRAND } from "@/config/brand";

import { cn } from "@/lib/utils";

import { BrandIcon } from "./brand-icon";

// =====================================
// Brand Logo Props
// =====================================

interface BrandLogoProps {
  className?: string;

  size?: "sm" | "md" | "lg";

  iconOnly?: boolean;

  href?: string;
}

// =====================================
// Logo Size Configuration
// =====================================

const logoSizes = {
  sm: {
    icon: "size-8",
    text: "text-lg",
    gap: "gap-2",
  },

  md: {
    icon: "size-10",
    text: "text-2xl",
    gap: "gap-2.5",
  },

  lg: {
    icon: "size-12",
    text: "text-3xl",
    gap: "gap-3",
  },
} as const;

// =====================================
// Brand Logo
// =====================================

export function BrandLogo({
  className,

  size = "md",

  iconOnly = false,

  href = "/",
}: BrandLogoProps) {
  const styles = logoSizes[size];

  return (
    <Link
      href={href}
      aria-label={`${BRAND.name} home`}
      className={cn(
        "inline-flex w-fit items-center rounded-lg",
        "focus-visible:outline-none",
        "focus-visible:ring-2 focus-visible:ring-ring",
        "focus-visible:ring-offset-2",
        "focus-visible:ring-offset-background",
        styles.gap,
        className
      )}
    >
      <BrandIcon className={styles.icon} />

      {!iconOnly && (
        <span
          className={cn(
            "font-heading font-bold",
            "leading-none tracking-tight",
            styles.text
          )}
        >
          <span className="text-foreground">
            Eco
          </span>

          <span className="text-primary">
            Loop
          </span>
        </span>
      )}
    </Link>
  );
}
