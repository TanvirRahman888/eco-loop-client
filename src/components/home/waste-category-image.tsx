"use client";

import { useState } from "react";

import Image from "next/image";

import { Recycle } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";

import { cn } from "@/lib/utils";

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
  source?: string,
): string | null {
  if (
    typeof source !== "string" ||
    !source.trim() ||
    source.length > 2048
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
// Image Fallback
// =====================================

function WasteCategoryImageFallback({
  name,
}: {
  name: string;
}) {
  return (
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
  );
}

// =====================================
// Remote Image Loading Properties
// =====================================

interface RemoteCategoryImageProps {
  imageUrl: string;

  name: string;
}

// =====================================
// Remote Waste Category Image
// =====================================

function RemoteCategoryImage({
  imageUrl,
  name,
}: RemoteCategoryImageProps) {
  const [status, setStatus] = useState<
    "loading" | "loaded" | "failed"
  >("loading");

  if (status === "failed") {
    return (
      <WasteCategoryImageFallback
        name={name}
      />
    );
  }

  return (
    <>
      {/* Image Loading Placeholder */}

      {status === "loading" && (
        <Skeleton
          className="
            pointer-events-none absolute
            inset-0 size-full rounded-none
            bg-emerald-200/60
            dark:bg-emerald-900/60
          "
        />
      )}

      {/* Remote Category Image */}

      <Image
        src={imageUrl}
        alt={`${name} waste category`}
        fill
        unoptimized
        loading="lazy"
        referrerPolicy="no-referrer"
        sizes="
          (max-width: 640px) 100vw,
          (max-width: 1024px) 50vw,
          33vw
        "
        onLoad={() => {
          setStatus("loaded");
        }}
        onError={() => {
          setStatus("failed");
        }}
        className={cn(
          "object-cover",

          "motion-safe:transition-all",
          "motion-safe:duration-500",
          "motion-safe:group-hover:scale-105",

          status === "loaded"
            ? "opacity-100"
            : "opacity-0",
        )}
      />
    </>
  );
}

// =====================================
// Waste Category Image
// =====================================

export function WasteCategoryImage({
  src,
  name,
}: WasteCategoryImageProps) {
  const imageUrl = getSafeImageUrl(src);

  return (
    <div
      className="
        relative aspect-16/10
        w-full overflow-hidden
        bg-emerald-100
        dark:bg-emerald-950
      "
    >
      {imageUrl ? (
        <RemoteCategoryImage
          key={imageUrl}
          imageUrl={imageUrl}
          name={name}
        />
      ) : (
        <WasteCategoryImageFallback
          name={name}
        />
      )}
    </div>
  );
}