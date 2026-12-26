
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import { UserRound } from "lucide-react";

import { cn } from "@/lib/utils";

// =====================================
// User Avatar Props
// =====================================

interface UserAvatarProps {
  name?: string | null;

  imageUrl?: string | null;

  size?: "sm" | "md" | "lg" | "xl";

  decorative?: boolean;

  className?: string;
}

// =====================================
// Avatar Sizes
// =====================================

const avatarSizes = {
  sm: "size-8 text-xs",

  md: "size-10 text-sm",

  lg: "size-14 text-lg",

  xl: "size-24 text-2xl",
} as const;

// =====================================
// Generate User Initials
// =====================================

function getInitials(name?: string | null) {
  const words = name
    ?.trim()
    .split(/\s+/)
    .filter(Boolean);

  if (!words?.length) {
    return "";
  }

  const first = Array.from(words[0])[0] ?? "";

  const last =
    words.length > 1
      ? Array.from(words[words.length - 1])[0] ?? ""
      : "";

  return `${first}${last}`.toLocaleUpperCase();
}

// =====================================
// User Avatar
// =====================================

export function UserAvatar({
  name,

  imageUrl,

  size = "md",

  decorative = false,

  className,
}: UserAvatarProps) {
  const initials = getInitials(name);

  const displayName =
    name?.trim() || "User";

  const imageSource =
    imageUrl?.trim() || undefined;

  return (
    <Avatar
      role={decorative ? undefined : "img"}
      aria-label={
        decorative
          ? undefined
          : `${displayName}'s avatar`
      }
      aria-hidden={decorative || undefined}
      className={cn(
        avatarSizes[size],
        className
      )}
    >
      {imageSource && (
        <AvatarImage
          src={imageSource}
          alt=""
          referrerPolicy="no-referrer"
        />
      )}

      <AvatarFallback
        aria-hidden="true"
        className={cn(
          "bg-accent font-semibold text-accent-foreground",
          "text-inherit"
        )}
      >
        {initials || (
          <UserRound
            className="size-1/2"
            aria-hidden="true"
          />
        )}
      </AvatarFallback>
    </Avatar>
  );
}
