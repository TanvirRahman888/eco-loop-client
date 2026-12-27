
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
  SERVICE_AREA_LIMITS,
  serviceAreaFormSchema,
  type ServiceAreaFormValues,
} from "@/lib/validations/admin-service-area.validation";

import {
  getMutationErrorMessage,
} from "@/lib/api/error-message";

import type {
  AdminServiceArea,
} from "@/types/service-area";

// =====================================
// Service Area Form Properties
// =====================================

interface ServiceAreaFormDialogProps {
  area?: AdminServiceArea;

  disabled?: boolean;

  onSave: (
    values: ServiceAreaFormValues,

    area?: AdminServiceArea
  ) => Promise<void>;
}

// =====================================
// Form Error Types
// =====================================

type FieldErrors = Partial<
  Record<
    keyof ServiceAreaFormValues,
    string
  >
>;

// =====================================
// Initial Form Values
// =====================================

function getInitialValues(
  area?: AdminServiceArea
): ServiceAreaFormValues {
  return {
    name: area?.name ?? "",

    city: area?.city ?? "",

    description:
      area?.description ?? "",

    isActive:
      area?.isActive ?? true,
  };
}

// =====================================
// Service Area Form Dialog
// =====================================

export function ServiceAreaFormDialog({
  area,

  disabled = false,

  onSave,
}: ServiceAreaFormDialogProps) {
  const id = useId();

  const isEditing = Boolean(area);

  const [open, setOpen] =
    useState(false);

  const [values, setValues] =
    useState<ServiceAreaFormValues>(
      () => getInitialValues(area)
    );

  const [errors, setErrors] =
    useState<FieldErrors>({});

  const [submissionError, setSubmissionError] =
    useState("");

  const [isPending, setIsPending] =
    useState(false);

  const submissionLock =
    useRef(false);

  // ===================================
  // Reset Service Area Form
  // ===================================

  function resetForm() {
    setValues(
      getInitialValues(area)
    );

    setErrors({});

    setSubmissionError("");
  }

  // ===================================
  // Update Form Field
  // ===================================

  function updateField<
    TField extends keyof ServiceAreaFormValues
  >(
    field: TField,

    value: ServiceAreaFormValues[TField]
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
  // Submit Service Area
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
      serviceAreaFormSchema.safeParse(
        values
      );

    if (!result.success) {
      const fieldErrors: FieldErrors = {};

      for (const issue of result.error.issues) {
        const field = issue.path[0];

        if (
          field === "name" ||
          field === "city" ||
          field === "description" ||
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
        area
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
  // Service Area Form Interface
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
            : "Add Service Area"}
        </Button>
      </DialogTrigger>

      <DialogContent
        className="
          max-h-[85dvh]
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
          <DialogTitle>
            {isEditing
              ? "Edit service area"
              : "Create service area"}
          </DialogTitle>

          <DialogDescription>
            Configure the location and
            availability of EcoLoop collection
            coverage.
          </DialogDescription>
        </DialogHeader>

        <form
          noValidate
          className="space-y-5"
          onSubmit={handleSubmit}
        >
          {/* Area Name */}

          <div className="space-y-2">
            <Label htmlFor={`${id}-name`}>
              Area name *
            </Label>

            <Input
              id={`${id}-name`}
              value={values.name}
              maxLength={
                SERVICE_AREA_LIMITS.nameMaxLength
              }
              disabled={isPending}
              placeholder="e.g. Dhanmondi"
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

          {/* City Or District */}

          <div className="space-y-2">
            <Label htmlFor={`${id}-city`}>
              City or district *
            </Label>

            <Input
              id={`${id}-city`}
              value={values.city}
              maxLength={
                SERVICE_AREA_LIMITS.cityMaxLength
              }
              disabled={isPending}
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

          {/* Service Area Description */}

          <div className="space-y-2">
            <Label htmlFor={`${id}-description`}>
              Description *
            </Label>

            <Textarea
              id={`${id}-description`}
              rows={5}
              value={values.description}
              disabled={isPending}
              maxLength={
                SERVICE_AREA_LIMITS.descriptionMaxLength
              }
              placeholder="Describe the collection coverage of this area..."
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
              {SERVICE_AREA_LIMITS.descriptionMaxLength}
            </p>

            {errors.description && (
              <p role="alert" className="text-xs text-destructive">
                {errors.description}
              </p>
            )}
          </div>

          {/* Area Availability */}

          <div className="flex items-center justify-between gap-4 rounded-xl border p-4">
            <div className="space-y-1">
              <Label htmlFor={`${id}-active`}>
                Active service area
              </Label>

              <p className="text-xs text-muted-foreground">
                Available for future collection
                request pickup locations.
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
              className="rounded-xl bg-danger-muted p-3 text-sm text-destructive"
            >
              {submissionError}
            </p>
          )}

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
                <LoaderCircle className="size-4 motion-safe:animate-spin" />
              )}

              {isPending
                ? "Saving..."
                : isEditing
                  ? "Save Changes"
                  : "Create Service Area"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
