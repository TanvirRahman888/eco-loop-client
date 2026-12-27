
"use client";

import {
  useId,
  useRef,
  useState,
  type FormEvent,
} from "react";

import {
  Plus,
  Pencil,
  LoaderCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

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
  AcceptedCategorySelect,
} from "@/components/dashboard/admin/resources/recycling-centers/accepted-category-select";

import {
  RECYCLING_CENTER_LIMITS,
  recyclingCenterFormSchema,
  type RecyclingCenterFormValues,
  type ValidatedRecyclingCenterForm,
} from "@/lib/validations/admin-recycling-center.validation";

import {
  getMutationErrorMessage,
} from "@/lib/api/error-message";

import type {
  AdminRecyclingCenter,
} from "@/types/recycling-center";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

// =====================================
// Recycling Center Form Properties
// =====================================

interface RecyclingCenterFormDialogProps {
  scope: ProtectedQueryScope;

  center?: AdminRecyclingCenter;

  disabled?: boolean;

  onSave: (
    values: ValidatedRecyclingCenterForm,

    center?: AdminRecyclingCenter
  ) => Promise<void>;
}

// =====================================
// Form Error Types
// =====================================

type FieldErrors = Partial<
  Record<
    keyof RecyclingCenterFormValues,
    string
  >
>;

// =====================================
// Initial Form Values
// =====================================

function getInitialValues(
  center?: AdminRecyclingCenter
): RecyclingCenterFormValues {
  return {
    name: center?.name ?? "",

    address: center?.address ?? "",

    city: center?.city ?? "",

    phone: center?.phone ?? "",

    email: center?.email ?? "",

    description:
      center?.description ?? "",

    acceptedCategories: [
      ...(center?.acceptedCategories ?? []),
    ],

    isActive:
      center?.isActive ?? true,
  };
}

// =====================================
// Recycling Center Form Dialog
// =====================================

export function RecyclingCenterFormDialog({
  scope,

  center,

  disabled = false,

  onSave,
}: RecyclingCenterFormDialogProps) {
  const id = useId();

  const isEditing =
    Boolean(center);

  const [open, setOpen] =
    useState(false);

  const [values, setValues] =
    useState<RecyclingCenterFormValues>(
      () => getInitialValues(center)
    );

  const [
    originalCenter,
    setOriginalCenter,
  ] = useState(center);

  const [errors, setErrors] =
    useState<FieldErrors>({});

  const [
    submissionError,
    setSubmissionError,
  ] = useState("");

  const [isPending, setIsPending] =
    useState(false);

  const submissionLock =
    useRef(false);

  // ===================================
  // Reset Form
  // ===================================

  function resetForm() {
    setValues(
      getInitialValues(center)
    );

    setOriginalCenter(center);

    setErrors({});

    setSubmissionError("");
  }

  // ===================================
  // Update Form Field
  // ===================================

  function updateField<
    TField extends keyof RecyclingCenterFormValues
  >(
    field: TField,

    value: RecyclingCenterFormValues[TField]
  ) {
    setValues((previous) => ({
      ...previous,

      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,

      [field]: undefined,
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
  // Submit Recycling Center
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
      recyclingCenterFormSchema.safeParse(
        values
      );

    if (!result.success) {
      const fieldErrors: FieldErrors = {};

      for (
        const issue of result.error.issues
      ) {
        const field =
          issue.path[0];

        if (
          field === "name" ||
          field === "address" ||
          field === "city" ||
          field === "phone" ||
          field === "email" ||
          field === "description" ||
          field === "acceptedCategories" ||
          field === "isActive"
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
      await onSave(
        result.data,
        originalCenter
      );

      setOpen(false);

      resetForm();
    } catch (error: unknown) {
      setSubmissionError(
        getMutationErrorMessage(error)
      );
    } finally {
      submissionLock.current = false;

      setIsPending(false);
    }
  }

  // ===================================
  // Recycling Center Form Interface
  // ===================================

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
    >
      <DialogTrigger asChild>
        <Button
          type="button"
          variant={
            isEditing
              ? "outline"
              : "default"
          }
          size={
            isEditing
              ? "sm"
              : "default"
          }
          disabled={disabled}
        >
          {isEditing ? (
            <Pencil className="size-4" />
          ) : (
            <Plus className="size-4" />
          )}

          {isEditing
            ? "Edit"
            : "Add Recycling Center"}
        </Button>
      </DialogTrigger>

      <DialogContent
        className="
          max-h-[90dvh]
          max-w-[calc(100%-2rem)]
          overflow-y-auto
          sm:max-w-2xl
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
          <DialogTitle>
            {isEditing
              ? "Edit recycling center"
              : "Create recycling center"}
          </DialogTitle>

          <DialogDescription>
            Configure facility information,
            accepted waste categories and
            operational availability.
          </DialogDescription>
        </DialogHeader>

        <form
          noValidate
          className="space-y-5"
          onSubmit={handleSubmit}
        >
          {/* Center Name */}

          <div className="space-y-2">
            <Label htmlFor={`${id}-name`}>
              Recycling center name *
            </Label>

            <Input
              id={`${id}-name`}
              value={values.name}
              disabled={isPending}
              maxLength={
                RECYCLING_CENTER_LIMITS.nameMaxLength
              }
              placeholder="e.g. Green Recycling Center"
              aria-invalid={
                Boolean(errors.name)
              }
              onChange={(event) =>
                updateField(
                  "name",
                  event.target.value
                )
              }
            />

            {errors.name && (
              <p role="alert" className="text-xs text-destructive">
                {errors.name}
              </p>
            )}
          </div>

          {/* Center Address */}

          <div className="space-y-2">
            <Label htmlFor={`${id}-address`}>
              Street address *
            </Label>

            <Textarea
              id={`${id}-address`}
              rows={3}
              value={values.address}
              disabled={isPending}
              maxLength={
                RECYCLING_CENTER_LIMITS.addressMaxLength
              }
              placeholder="Enter the complete facility address..."
              aria-invalid={
                Boolean(errors.address)
              }
              onChange={(event) =>
                updateField(
                  "address",
                  event.target.value
                )
              }
            />

            {errors.address && (
              <p role="alert" className="text-xs text-destructive">
                {errors.address}
              </p>
            )}
          </div>

          {/* City */}

          <div className="space-y-2">
            <Label htmlFor={`${id}-city`}>
              City or district *
            </Label>

            <Input
              id={`${id}-city`}
              value={values.city}
              disabled={isPending}
              maxLength={
                RECYCLING_CENTER_LIMITS.cityMaxLength
              }
              placeholder="e.g. Dhaka"
              aria-invalid={
                Boolean(errors.city)
              }
              onChange={(event) =>
                updateField(
                  "city",
                  event.target.value
                )
              }
            />

            {errors.city && (
              <p role="alert" className="text-xs text-destructive">
                {errors.city}
              </p>
            )}
          </div>

          {/* Contact Information */}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="min-w-0 space-y-2">
              <Label htmlFor={`${id}-phone`}>
                Phone number
              </Label>

              <Input
                id={`${id}-phone`}
                type="tel"
                value={values.phone}
                disabled={isPending}
                maxLength={
                  RECYCLING_CENTER_LIMITS.phoneMaxLength
                }
                placeholder="+880..."
                aria-invalid={
                  Boolean(errors.phone)
                }
                onChange={(event) =>
                  updateField(
                    "phone",
                    event.target.value
                  )
                }
              />

              {errors.phone && (
                <p role="alert" className="text-xs text-destructive">
                  {errors.phone}
                </p>
              )}
            </div>

            <div className="min-w-0 space-y-2">
              <Label htmlFor={`${id}-email`}>
                Email address
              </Label>

              <Input
                id={`${id}-email`}
                type="email"
                value={values.email}
                disabled={isPending}
                maxLength={
                  RECYCLING_CENTER_LIMITS.emailMaxLength
                }
                placeholder="center@example.com"
                aria-invalid={
                  Boolean(errors.email)
                }
                onChange={(event) =>
                  updateField(
                    "email",
                    event.target.value
                  )
                }
              />

              {errors.email && (
                <p role="alert" className="text-xs text-destructive">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          {/* Description */}

          <div className="space-y-2">
            <Label htmlFor={`${id}-description`}>
              Description
            </Label>

            <Textarea
              id={`${id}-description`}
              rows={4}
              value={values.description}
              disabled={isPending}
              maxLength={
                RECYCLING_CENTER_LIMITS.descriptionMaxLength
              }
              placeholder="Describe the recycling facility and its operations..."
              aria-invalid={
                Boolean(errors.description)
              }
              onChange={(event) =>
                updateField(
                  "description",
                  event.target.value
                )
              }
            />

            <p className="text-right text-xs text-muted-foreground">
              {values.description.length}/
              {RECYCLING_CENTER_LIMITS.descriptionMaxLength}
            </p>

            {errors.description && (
              <p role="alert" className="text-xs text-destructive">
                {errors.description}
              </p>
            )}
          </div>

          {/* Accepted Waste Categories */}

          {open && (
            <AcceptedCategorySelect
              scope={scope}
              value={
                values.acceptedCategories
              }
              originalCategoryIds={
                originalCenter
                  ?.acceptedCategories ?? []
              }
              disabled={isPending}
              error={
                errors.acceptedCategories
              }
              onChange={(categoryIds) =>
                updateField(
                  "acceptedCategories",
                  categoryIds
                )
              }
            />
          )}

          {/* Operational Availability */}

          <div className="flex items-center justify-between gap-4 rounded-xl border p-4">
            <div className="space-y-1">
              <Label htmlFor={`${id}-active`}>
                Active recycling center
              </Label>

              <p className="text-xs leading-relaxed text-muted-foreground">
                Available for eligible operator
                recycling and waste processing
                workflows.
              </p>
            </div>

            <Switch
              id={`${id}-active`}
              checked={values.isActive}
              disabled={isPending}
              onCheckedChange={(checked) =>
                updateField(
                  "isActive",
                  checked
                )
              }
            />
          </div>

          {/* API Submission Error */}

          {submissionError && (
            <p
              role="alert"
              className="
                rounded-xl bg-danger-muted
                p-3 text-sm text-destructive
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
              {isPending && (
                <LoaderCircle
                  className="size-4 motion-safe:animate-spin"
                  aria-hidden="true"
                />
              )}

              {isPending
                ? "Saving..."
                : isEditing
                  ? "Save Changes"
                  : "Create Recycling Center"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
