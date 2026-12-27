"use client";

import { useState } from "react";

import Image from "next/image";

import {
  ImageOff,
  ExternalLink,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  collectionImageUrlSchema,
} from "@/lib/validations/collection-request.validation";

// =====================================
// Request Image Preview Properties
// =====================================

interface RequestImagePreviewProps {
  src?: string | null;

  alt: string;

  emptyMessage?: string;
}

// =====================================
// Request Image Preview
// =====================================

export function RequestImagePreview({
  src,
  alt,
  emptyMessage = "No photograph provided",
}: RequestImagePreviewProps) {
  const [failedUrl, setFailedUrl] =
    useState("");

  const url = src?.trim() ?? "";

  const validUrl =
    url !== "" &&
    collectionImageUrlSchema.safeParse(
      url
    ).success;

  const canDisplay =
    validUrl && failedUrl !== url;

  return (
    <div className="space-y-3">
      <div className="relative aspect-video overflow-hidden rounded-xl border bg-muted/40">
        {canDisplay ? (
          <Image
            src={url}
            alt={alt}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 400px"
            referrerPolicy="no-referrer"
            className="object-contain"
            onError={() =>
              setFailedUrl(url)
            }
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 p-4 text-center">
            <ImageOff
              className="size-8 text-muted-foreground"
              aria-hidden="true"
            />

            <p className="text-xs text-muted-foreground">
              {validUrl
                ? "Unable to load photograph"
                : emptyMessage}
            </p>
          </div>
        )}
      </div>

      {canDisplay && (
        <Button
          asChild
          variant="outline"
          size="sm"
          className="w-full"
        >
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Full Photograph

            <ExternalLink
              className="size-3.5"
              aria-hidden="true"
            />
          </a>
        </Button>
      )}
    </div>
  );
}