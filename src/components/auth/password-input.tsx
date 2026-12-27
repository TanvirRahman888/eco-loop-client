
"use client";

import {
  useState,
  type ComponentProps,
} from "react";

import {
  Eye,
  EyeOff,
  LockKeyhole,
} from "lucide-react";

import { Input } from "@/components/ui/input";

import { cn } from "@/lib/utils";

// =====================================
// Password Input Properties
// =====================================

type PasswordInputProps = Omit<
  ComponentProps<typeof Input>,
  "type"
>;

// =====================================
// Password Input
// =====================================

export function PasswordInput({
  className,
  disabled,
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] =
    useState(false);

  return (
    <div className="relative">
      <LockKeyhole
        aria-hidden="true"
        className="
          pointer-events-none absolute left-3
          top-1/2 size-4 -translate-y-1/2
          text-white/65
        "
      />

      <Input
        {...props}
        disabled={disabled}
        type={visible ? "text" : "password"}
        className={cn(
          "h-12 rounded-xl border-white/30",
          "bg-white/5 pl-10 pr-11 text-white",
          "placeholder:text-white/50",
          "focus-visible:border-emerald-300",
          "focus-visible:ring-emerald-300/25",
          className
        )}
      />

      <button
        type="button"
        disabled={disabled}
        aria-label={
          visible
            ? "Hide password"
            : "Show password"
        }
        aria-pressed={visible}
        onClick={() =>
          setVisible((previous) => !previous)
        }
        className="
          absolute right-1.5 top-1/2
          flex size-9 -translate-y-1/2
          items-center justify-center rounded-lg
          text-white/70 transition-colors
          hover:bg-white/10 hover:text-white
          focus-visible:outline-2
          focus-visible:outline-emerald-300
          disabled:opacity-50
        "
      >
        {visible ? (
          <EyeOff className="size-4" />
        ) : (
          <Eye className="size-4" />
        )}
      </button>
    </div>
  );
}
