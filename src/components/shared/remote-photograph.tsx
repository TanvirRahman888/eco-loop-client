"use client";

import { useState } from "react";

import Image from "next/image";

import { Skeleton } from "@/components/ui/skeleton";

import { cn } from "@/lib/utils";

// =====================================
// Remote Photograph Properties
// =====================================

interface RemotePhotographProps {
  src: string;

  alt: string;

  sizes?: string;

  onError?: () => void;
}

// =====================================
// Remote Photograph
// =====================================

export function RemotePhotograph({
  src,
  alt,
  sizes = "600px",
  onError,
}: RemotePhotographProps) {
  const [isLoaded, setIsLoaded] =
    useState(false);

  return (
    <>
      {!isLoaded && (
        <div
          role="status"
          aria-label="Loading photograph"
          className="absolute inset-0"
        >
          <span className="sr-only">
            Loading photograph...
          </span>

          <Skeleton
            className="
              absolute inset-0
              size-full rounded-none
            "
          />
        </div>
      )}

      <Image
        src={src}
        alt={alt}
        fill
        unoptimized
        sizes={sizes}
        referrerPolicy="no-referrer"
        onLoad={() => {
          setIsLoaded(true);
        }}
        onError={() => {
          setIsLoaded(true);

          onError?.();
        }}
        className={cn(
          "object-contain",
          "motion-safe:transition-opacity",
          "motion-safe:duration-300",

          isLoaded
            ? "opacity-100"
            : "opacity-0",
        )}
      />
    </>
  );
}