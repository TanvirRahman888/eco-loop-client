
"use client";

import {
  Circle,
  CircleCheck,
  CircleX,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
  getPasswordRequirements,
} from "@/lib/validations/auth.validation";

// =====================================
// Component Properties
// =====================================

interface PasswordRequirementsProps {
  password: string;

  id?: string;
}

// =====================================
// Real-Time Password Requirements
// =====================================

export function PasswordRequirements({
  password,
  id = "password-requirements",
}: PasswordRequirementsProps) {
  const requirements =
    getPasswordRequirements(password);

  const satisfiedCount =
    requirements.filter(
      (requirement) => requirement.valid
    ).length;

  const totalRequirements =
    requirements.length;

  const hasInput =
    password.length > 0;

  const allSatisfied =
    satisfiedCount === totalRequirements;

  return (
    <div
      id={id}
      className="
        space-y-2 rounded-xl
        border border-white/15
        bg-black/10 p-3
      "
    >
      {/* Requirements Heading */}

      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-white/85">
          Password requirements
        </p>

        <span
          className={cn(
            "text-xs font-medium",
            allSatisfied
              ? "text-green-300"
              : "text-white/60"
          )}
          aria-live="polite"
        >
          {satisfiedCount}/{totalRequirements} met
        </span>
      </div>

      {/* Requirement Progress */}

      <div
        className="flex gap-1.5"
        role="progressbar"
        aria-label="Password requirements completed"
        aria-valuemin={0}
        aria-valuemax={totalRequirements}
        aria-valuenow={satisfiedCount}
      >
        {requirements.map(
          (requirement, index) => (
            <div
              key={requirement.id}
              className={cn(
                "h-1 flex-1 rounded-full",
                "transition-colors duration-300",

                index >= satisfiedCount
                  ? "bg-white/15"
                  : allSatisfied
                    ? "bg-green-400"
                    : satisfiedCount >= 3
                      ? "bg-amber-400"
                      : "bg-red-400"
              )}
            />
          )
        )}
      </div>

      {/* Individual Requirements */}

      <ul className="space-y-1.5">
        {requirements.map((requirement) => {
          const Icon = requirement.valid
            ? CircleCheck
            : hasInput
              ? CircleX
              : Circle;

          return (
            <li
              key={requirement.id}
              className={cn(
                "flex items-center gap-2",
                "text-xs transition-colors",

                requirement.valid
                  ? "text-green-300"
                  : hasInput
                    ? "text-red-200"
                    : "text-white/65"
              )}
            >
              <Icon
                className="size-3.5 shrink-0"
                aria-hidden="true"
              />

              <span>
                <span className="sr-only">
                  {requirement.valid
                    ? "Met: "
                    : "Not met: "}
                </span>

                {requirement.label}
              </span>
            </li>
          );
        })}
      </ul>

      {/* Maximum Password Length */}

      {password.length > 128 && (
        <p
          role="alert"
          className="text-xs text-red-200"
        >
          Password cannot exceed 128 characters.
        </p>
      )}
    </div>
  );
}
