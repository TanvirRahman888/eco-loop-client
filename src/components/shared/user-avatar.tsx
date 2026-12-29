
"use client";

import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@/components/ui/avatar";

import { cn } from "@/lib/utils";

// =====================================
// User Avatar Properties
// =====================================

interface UserAvatarProps {
  name: string;

  imageUrl?: string | null;

  size?:
    | "xs"
    | "sm"
    | "md"
    | "lg"
    | "xl";

  className?: string;

  decorative?: boolean;
}

// =====================================
// Avatar Sizes
// =====================================

const AVATAR_SIZES = {
  xs: "size-6 text-[10px]",

  sm: "size-8 text-xs",

  md: "size-10 text-sm",

  lg: "size-14 text-lg",

  xl: "size-24 text-2xl",
} as const;

// =====================================
// Generate User Initials
// =====================================

function getInitials(
  name: string,
): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) =>
        part.charAt(0).toUpperCase(),
      )
      .join("") || "EL"
  );
}

// =====================================
// Resolve Safe Profile Image URL
// =====================================

function getSafeImageUrl(
  value?: string | null,
): string | undefined {
  if (!value?.trim()) {
    return undefined;
  }

  try {
    const url = new URL(value.trim());

    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.href.length > 2048
    ) {
      return undefined;
    }

    return url.href;

  } catch {
    return undefined;
  }
}

// =====================================
// Shared User Avatar
// =====================================

export function UserAvatar({
  name,
  imageUrl,
  size = "md",
  className,
  decorative = false,
}: UserAvatarProps) {
  const safeImageUrl =
    getSafeImageUrl(imageUrl);

  return (
    <Avatar
      className={cn(
        AVATAR_SIZES[size],
        className,
      )}
      aria-hidden={
        decorative ? true : undefined
      }
      role={
        decorative ? undefined : "img"
      }
      aria-label={
        decorative
          ? undefined
          : `${name}'s profile picture`
      }
    >
      {safeImageUrl && (
        <AvatarImage
          key={safeImageUrl}
          src={safeImageUrl}
          alt=""
          referrerPolicy="no-referrer"
          className="object-cover"
        />
      )}

      <AvatarFallback
        className="
          bg-primary/10
          font-semibold
          text-primary
          [font-size:inherit]
        "
      >
        {getInitials(name)}
      </AvatarFallback>
    </Avatar>
  );
}
