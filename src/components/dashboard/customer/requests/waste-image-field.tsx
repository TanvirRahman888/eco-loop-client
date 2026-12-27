"use client";

import { useState } from "react";

import Image from "next/image";

import {
  ImagePlus,
  ImageOff,
  X,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import {
  COLLECTION_LIMITS,
} from "@/lib/collection/collection-constants";

import {
  collectionImageUrlSchema,
} from "@/lib/validations/collection-request.validation";

// =====================================
// Waste Image Field Props
// =====================================

interface WasteImageFieldProps {
  id: string;

  value: string;

  error?: string;

  disabled?: boolean;

  onChange: (
    value: string
  ) => void;
}

// =====================================
// Waste Image Field
// =====================================

export function WasteImageField({
  id,
  value,
  error,
  disabled = false,
  onChange,
}: WasteImageFieldProps) {
  const [
    previewUrl,
    setPreviewUrl,
  ] = useState("");

  const [
    failedUrl,
    setFailedUrl,
  ] = useState("");

  const validUrl =
    value.trim() !== "" &&
    collectionImageUrlSchema.safeParse(
      value
    ).success;

  const showPreview =
    previewUrl !== "" &&
    previewUrl === value.trim();

  return (
    <div className="space-y-3">
      <Label htmlFor={id}>
        Waste photograph (optional)
      </Label>

      <div className="flex flex-wrap gap-2">
        <Input
          id={id}
          type="url"
          value={value}
          disabled={disabled}
          maxLength={
            COLLECTION_LIMITS.maxImageUrlLength
          }
          placeholder="https://..."
          aria-invalid={Boolean(error)}
          aria-describedby={`${id}-help`}
          onChange={(event) => {
            setPreviewUrl("");

            setFailedUrl("");

            onChange(
              event.target.value
            );
          }}
          className="min-w-0 flex-1"
        />

        <Button
          type="button"
          variant="outline"
          disabled={
            disabled || !validUrl
          }
          onClick={() => {
            setFailedUrl("");

            setPreviewUrl(
              value.trim()
            );
          }}
        >
          Preview
        </Button>

        {value && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            disabled={disabled}
            aria-label="Remove waste image"
            onClick={() => {
              setPreviewUrl("");

              setFailedUrl("");

              onChange("");
            }}
          >
            <X className="size-4" />
          </Button>
        )}
      </div>

      <p
        id={`${id}-help`}
        className={
          error
            ? "text-xs text-destructive"
            : "text-xs text-muted-foreground"
        }
      >
        {error ||
          "You may provide a publicly accessible HTTPS photograph URL, or leave this field empty."}
      </p>

      {showPreview ? (
        <div className="relative h-44 overflow-hidden rounded-xl border bg-muted sm:h-52">
          {failedUrl === previewUrl ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 p-4 text-center">
              <ImageOff className="size-8 text-muted-foreground" />

              <p className="text-sm text-muted-foreground">
                Unable to load this image.
                Check the URL.
              </p>
            </div>
          ) : (
            <Image
              src={previewUrl}
              alt="Selected waste photograph"
              fill
              unoptimized
              sizes="600px"
              referrerPolicy="no-referrer"
              className="object-contain"
              onError={() =>
                setFailedUrl(
                  previewUrl
                )
              }
            />
          )}
        </div>
      ) : (
        <div className="flex min-h-28 flex-col items-center justify-center gap-2 rounded-xl border border-dashed bg-muted/20 p-4">
          <ImagePlus className="size-7 text-muted-foreground" />

          <p className="text-xs text-muted-foreground">
            Optional waste image preview
          </p>
        </div>
      )}
    </div>
  );
}