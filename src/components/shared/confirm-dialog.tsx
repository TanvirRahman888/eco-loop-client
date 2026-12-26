
"use client";

import type { ReactElement } from "react";

import {
  LoaderCircle,
  TriangleAlert,
} from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

// =====================================
// Confirmation Dialog Props
// =====================================

interface ConfirmDialogProps {
  open: boolean;

  onOpenChange: (open: boolean) => void;

  title: string;

  description: string;

  confirmText?: string;

  cancelText?: string;

  pendingText?: string;

  variant?: "default" | "destructive";

  isPending?: boolean;

  onConfirm: () => void;

  trigger?: ReactElement;
}

// =====================================
// Confirmation Dialog
// =====================================

export function ConfirmDialog({
  open,

  onOpenChange,

  title,

  description,

  confirmText = "Confirm",

  cancelText = "Cancel",

  pendingText = "Processing...",

  variant = "destructive",

  isPending = false,

  onConfirm,

  trigger,
}: ConfirmDialogProps) {
  return (
    <AlertDialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isPending) {
          onOpenChange(nextOpen);
        }
      }}
    >
      {trigger && (
        <AlertDialogTrigger asChild>
          {trigger}
        </AlertDialogTrigger>
      )}

      <AlertDialogContent
        className="max-w-[calc(100%-2rem)] sm:max-w-md"
        aria-busy={isPending}
        onEscapeKeyDown={(event) => {
          if (isPending) {
            event.preventDefault();
          }
        }}
      >
        <AlertDialogHeader>
          <AlertDialogMedia
            className={
              variant === "destructive"
                ? "bg-danger-muted text-destructive"
                : "bg-info-muted text-info"
            }
          >
            <TriangleAlert
              aria-hidden="true"
              className="size-5"
            />
          </AlertDialogMedia>

          <AlertDialogTitle>
            {title}
          </AlertDialogTitle>

          <AlertDialogDescription>
            {description}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel
            disabled={isPending}
            className="min-h-10"
          >
            {cancelText}
          </AlertDialogCancel>

          <AlertDialogAction
            variant={variant}
            disabled={isPending}
            className="min-h-10"
            onClick={(event) => {
              event.preventDefault();

              if (!isPending) {
                onConfirm();
              }
            }}
          >
            {isPending && (
              <LoaderCircle
                aria-hidden="true"
                className="size-4 animate-spin motion-reduce:animate-none"
              />
            )}

            {isPending
              ? pendingText
              : confirmText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
