
import {
  CheckCircle2,
  Circle,
  ShieldCheck,
} from "lucide-react";

import {
  getOperatorPasswordRequirements,
} from "@/lib/validations/admin-user-management.validation";

// =====================================
// Password Requirements Props
// =====================================

interface OperatorPasswordRequirementsProps {
  password: string;
}

// =====================================
// Operator Password Requirements
// =====================================

export function OperatorPasswordRequirements({
  password,
}: OperatorPasswordRequirementsProps) {
  const requirements =
    getOperatorPasswordRequirements(password);

  const isValid =
    requirements.every(
      (requirement) => requirement.valid
    );

  return (
    <div
      className="
        space-y-3 rounded-xl
        border bg-muted/30 p-4
      "
    >
      <div className="flex items-center gap-2">
        <ShieldCheck
          aria-hidden="true"
          className={
            isValid
              ? "size-4 text-success"
              : "size-4 text-muted-foreground"
          }
        />

        <p className="text-sm font-medium">
          Operator password requirements
        </p>
      </div>

      <ul className="grid gap-2 sm:grid-cols-2">
        {requirements.map((requirement) => {
          const Icon = requirement.valid
            ? CheckCircle2
            : Circle;

          return (
            <li
              key={requirement.id}
              className="flex items-start gap-2"
            >
              <Icon
                aria-hidden="true"
                className={
                  requirement.valid
                    ? "mt-0.5 size-4 shrink-0 text-success"
                    : "mt-0.5 size-4 shrink-0 text-muted-foreground"
                }
              />

              <span
                className={
                  requirement.valid
                    ? "text-xs text-success"
                    : "text-xs text-muted-foreground"
                }
              >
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

      <p
        aria-live="polite"
        className={
          isValid
            ? "text-xs font-medium text-success"
            : "text-xs text-muted-foreground"
        }
      >
        {isValid
          ? "All password requirements are satisfied."
          : "Complete all password requirements before creating the account."}
      </p>
    </div>
  );
}
