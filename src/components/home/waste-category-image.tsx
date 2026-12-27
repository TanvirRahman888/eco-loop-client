
"use client";

import { useState } from "react";

import Image from "next/image";

import { Recycle } from "lucide-react";

// =====================================
// Waste Category Image Properties
// =====================================

interface WasteCategoryImageProps {
  src?: string;

  name: string;
}

// =====================================
// Validate Image URL
// =====================================

function getSafeImageUrl(
  source?: string
): string | null {
  if (
    typeof source !== "string" ||
    !source.trim()
  ) {
    return null;
  }

  try {
    const url = new URL(source);

    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password
    ) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}

// =====================================
// Waste Category Image
// =====================================

export function WasteCategoryImage({
  src,
  name,
}: WasteCategoryImageProps) {
  const [failedSource, setFailedSource] =
    useState<string | null>(null);

  const imageUrl =
    getSafeImageUrl(src);

  const showImage =
    imageUrl !== null &&
    failedSource !== imageUrl;

  return (
    <div
      className="
        relative aspect-16/10
        w-full overflow-hidden
        bg-emerald-100
        dark:bg-emerald-950
      "
    >
      {showImage ? (
        <Image
          src={imageUrl}
          alt={`${name} waste category`}
          fill
          unoptimized
          sizes="
            (max-width: 640px) 100vw,
            (max-width: 1024px) 50vw,
            33vw
          "
          onError={() =>
            setFailedSource(imageUrl)
          }
          className="
            object-cover transition-transform
            duration-500
            motion-safe:group-hover:scale-105
          "
        />
      ) : (
        <div
          className="
            absolute inset-0 flex
            flex-col items-center
            justify-center gap-3
            bg-linear-to-br
            from-emerald-100
            to-emerald-200
            dark:from-emerald-950
            dark:to-emerald-900
          "
        >
          <Recycle
            className="
              size-16 text-emerald-600/70
              dark:text-emerald-300/70
            "
            aria-hidden="true"
          />

          <span
            className="
              max-w-full px-4 text-center
              text-sm font-medium
              text-emerald-800
              dark:text-emerald-200
            "
          >
            {name}
          </span>
        </div>
      )}
    </div>
  );
}
