
"use client";

import {
  useId,
  useRef,
  useState,
  type FormEvent,
} from "react";

import {
  UserRoundPlus,
  Eye,
  EyeOff,
  LoaderCircle,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  OperatorPasswordRequirements,
} from "@/components/dashboard/admin/users/operator-password-requirements";

import {
  createOperatorFormSchema,
  OPERATOR_PASSWORD_MAX_LENGTH,
  type CreateOperatorFormValues,
} from "@/lib/validations/admin-user-management.validation";

import {
  getMutationErrorMessage,
} from "@/lib/api/error-message";

import type {
  CreateOperatorInput,
} from "@/types/user-management";

// =====================================
// Operator Creation Dialog Properties
// =====================================

interface CreateOperatorDialogProps {
  disabled?: boolean;

  onCreate: (
    input: CreateOperatorInput
  ) => Promise<void>;
}

type FormErrors = Partial<
  Record<keyof CreateOperatorFormValues, string>
>;

// =====================================
// Initial Form Values
// =====================================

const INITIAL_VALUES: CreateOperatorFormValues = {
  name: "",

  email: "",

  password: "",

  confirmPassword: "",
};

// =====================================
// Operator Creation Dialog
// =====================================

export function CreateOperatorDialog({
  disabled = false,

  onCreate,
}: CreateOperatorDialogProps) {
  const formId = useId();

  const [open, setOpen] =
    useState(false);

  const [values, setValues] =
    useState<CreateOperatorFormValues>({
      ...INITIAL_VALUES,
    });

  const [errors, setErrors] =
    useState<FormErrors>({});

  const [submissionError, setSubmissionError] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [isPending, setIsPending] =
    useState(false);

  const submissionLock =
    useRef(false);

  // ===================================
  // Reset Sensitive Form Information
  // ===================================

  function resetForm() {
    setValues({
      ...INITIAL_VALUES,
    });

    setErrors({});

    setSubmissionError("");

    setShowPassword(false);

    setShowConfirmPassword(false);
  }

  // ===================================
  // Update Form Field
  // ===================================

  function updateField(
    field: keyof CreateOperatorFormValues,

    value: string
  ) {
    setValues((previous) => ({
      ...previous,

      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,

      [field]: undefined,

      ...(field === "password"
        ? {
            confirmPassword: undefined,
          }
        : {}),
    }));

    setSubmissionError("");
  }

  // ===================================
  // Dialog Visibility
  // ===================================

  function handleOpenChange(
    nextOpen: boolean
  ) {
    if (submissionLock.current) {
      return;
    }

    if (nextOpen && disabled) {
      return;
    }

    resetForm();

    setOpen(nextOpen);
  }

  // ===================================
  // Create Operator Account
  // ===================================

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (
      disabled ||
      submissionLock.current
    ) {
      return;
    }

    setErrors({});

    setSubmissionError("");

    const result =
      createOperatorFormSchema.safeParse(values);

    if (!result.success) {
      const fieldErrors: FormErrors = {};

      for (const issue of result.error.issues) {
        const field = issue.path[0];

        if (
          field === "name" ||
          field === "email" ||
          field === "password" ||
          field === "confirmPassword"
        ) {
          fieldErrors[field] ??=
            issue.message;
        }
      }

      setErrors(fieldErrors);

      return;
    }

    submissionLock.current = true;

    setIsPending(true);

    try {
      await onCreate({
        name: result.data.name,

        email: result.data.email,

        password: result.data.password,
      });

      resetForm();

      setOpen(false);
    } catch (error: unknown) {
      setSubmissionError(
        getMutationErrorMessage(error)
      );

      // Do not retain passwords after
      // an unsuccessful API submission.

      setValues((previous) => ({
        ...previous,

        password: "",

        confirmPassword: "",
      }));

      setShowPassword(false);

      setShowConfirmPassword(false);
    } finally {
      submissionLock.current = false;

      setIsPending(false);
    }
  }

  // ===================================
  // Dialog Interface
  // ===================================

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
    >
      <DialogTrigger asChild>
        <Button
          type="button"
          disabled={disabled}
          className="rounded-xl"
        >
          <UserRoundPlus
            className="size-4"
            aria-hidden="true"
          />

          Create Operator
        </Button>
      </DialogTrigger>

      <DialogContent
        className="
          max-h-[90dvh]
          max-w-[calc(100%-2rem)]
          overflow-y-auto
          sm:max-w-xl
        "
        aria-busy={isPending}
        onEscapeKeyDown={(event) => {
          if (submissionLock.current) {
            event.preventDefault();
          }
        }}
        onInteractOutside={(event) => {
          if (submissionLock.current) {
            event.preventDefault();
          }
        }}
      >
        <DialogHeader>
          <div
            className="
              mb-2 flex size-12 items-center
              justify-center rounded-xl
              bg-emerald-500/10
              text-emerald-700
              dark:text-emerald-400
            "
          >
            <UserRoundPlus
              className="size-6"
              aria-hidden="true"
            />
          </div>

          <DialogTitle>
            Create operator account
          </DialogTitle>

          <DialogDescription>
            Provision a new EcoLoop collection
            operator with a secure password.
          </DialogDescription>
        </DialogHeader>

        <form
          noValidate
          autoComplete="off"
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          {/* Operator Name */}

          <div className="space-y-2">
            <Label htmlFor={`${formId}-name`}>
              Full name *
            </Label>

            <Input
              id={`${formId}-name`}
              value={values.name}
              maxLength={100}
              disabled={isPending}
              autoComplete="off"
              placeholder="Enter operator name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={
                errors.name
                  ? `${formId}-name-error`
                  : undefined
              }
              onChange={(event) =>
                updateField(
                  "name",
                  event.target.value
                )
              }
            />

            {errors.name && (
              <p
                id={`${formId}-name-error`}
                className="text-xs text-destructive"
              >
                {errors.name}
              </p>
            )}
          </div>

          {/* Operator Email */}

          <div className="space-y-2">
            <Label htmlFor={`${formId}-email`}>
              Email address *
            </Label>

            <Input
              id={`${formId}-email`}
              type="email"
              value={values.email}
              maxLength={254}
              disabled={isPending}
              autoComplete="off"
              placeholder="operator@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email
                  ? `${formId}-email-error`
                  : undefined
              }
              onChange={(event) =>
                updateField(
                  "email",
                  event.target.value
                )
              }
            />

            {errors.email && (
              <p
                id={`${formId}-email-error`}
                className="text-xs text-destructive"
              >
                {errors.email}
              </p>
            )}
          </div>

          {/* Operator Password */}

          <div className="space-y-2">
            <Label htmlFor={`${formId}-password`}>
              Password *
            </Label>

            <div className="relative">
              <Input
                id={`${formId}-password`}
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                value={values.password}
                maxLength={
                  OPERATOR_PASSWORD_MAX_LENGTH
                }
                disabled={isPending}
                autoComplete="new-password"
                placeholder="Create a secure password"
                className="pr-12"
                aria-invalid={
                  Boolean(errors.password)
                }
                aria-describedby={
                  errors.password
                    ? `${formId}-password-error`
                    : undefined
                }
                onChange={(event) =>
                  updateField(
                    "password",
                    event.target.value
                  )
                }
              />

              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={isPending}
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
                className="
                  absolute right-1 top-1/2
                  size-8 -translate-y-1/2
                "
                onClick={() =>
                  setShowPassword(
                    (previous) => !previous
                  )
                }
              >
                {showPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </Button>
            </div>

            {errors.password && (
              <p
                id={`${formId}-password-error`}
                className="text-xs text-destructive"
              >
                {errors.password}
              </p>
            )}
          </div>

          <OperatorPasswordRequirements
            password={values.password}
          />

          {/* Password Confirmation */}

          <div className="space-y-2">
            <Label htmlFor={`${formId}-confirm`}>
              Confirm password *
            </Label>

            <div className="relative">
              <Input
                id={`${formId}-confirm`}
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                value={values.confirmPassword}
                maxLength={
                  OPERATOR_PASSWORD_MAX_LENGTH
                }
                disabled={isPending}
                autoComplete="new-password"
                placeholder="Confirm operator password"
                className="pr-12"
                aria-invalid={
                  Boolean(errors.confirmPassword)
                }
                aria-describedby={
                  errors.confirmPassword
                    ? `${formId}-confirm-error`
                    : undefined
                }
                onChange={(event) =>
                  updateField(
                    "confirmPassword",
                    event.target.value
                  )
                }
              />

              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={isPending}
                aria-label={
                  showConfirmPassword
                    ? "Hide confirmed password"
                    : "Show confirmed password"
                }
                className="
                  absolute right-1 top-1/2
                  size-8 -translate-y-1/2
                "
                onClick={() =>
                  setShowConfirmPassword(
                    (previous) => !previous
                  )
                }
              >
                {showConfirmPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </Button>
            </div>

            {errors.confirmPassword && (
              <p
                id={`${formId}-confirm-error`}
                className="text-xs text-destructive"
              >
                {errors.confirmPassword}
              </p>
            )}
          </div>

          {/* Security Information */}

          <div
            className="
              flex items-start gap-3
              rounded-xl bg-info-muted p-4
            "
          >
            <ShieldCheck
              className="mt-0.5 size-5 shrink-0 text-info"
              aria-hidden="true"
            />

            <div className="space-y-1">
              <p className="text-sm font-medium">
                Account security
              </p>

              <p className="text-xs leading-relaxed text-muted-foreground">
                Share the initial credentials
                securely with the intended operator.
                The operator should change the
                initial password after signing in.
              </p>
            </div>
          </div>

          {/* API Submission Error */}

          {submissionError && (
            <p
              role="alert"
              className="
                rounded-xl bg-danger-muted
                p-4 text-sm text-destructive
              "
            >
              {submissionError}
            </p>
          )}

          {/* Dialog Footer */}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={isPending}
              onClick={() =>
                handleOpenChange(false)
              }
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={
                disabled ||
                isPending
              }
            >
              {isPending ? (
                <LoaderCircle
                  className="size-4 motion-safe:animate-spin"
                  aria-hidden="true"
                />
              ) : (
                <UserRoundPlus
                  className="size-4"
                  aria-hidden="true"
                />
              )}

              {isPending
                ? "Creating Operator..."
                : "Create Operator"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
