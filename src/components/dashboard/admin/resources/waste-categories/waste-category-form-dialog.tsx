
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
  WASTE_CATEGORY_LIMITS,
  wasteCategoryFormSchema,
  type WasteCategoryFormValues,
  type ValidatedWasteCategoryForm,
} from "@/lib/validations/admin-waste-category.validation";

import {
  getMutationErrorMessage,
} from "@/lib/api/error-message";

import type {
  AdminWasteCategory,
} from "@/types/waste-category";

// =====================================
// Category Form Dialog Properties
// =====================================

interface WasteCategoryFormDialogProps {
  category?: AdminWasteCategory;

  disabled?: boolean;

  onSave: (
    values: ValidatedWasteCategoryForm,

    category?: AdminWasteCategory
  ) => Promise<void>;
}

// =====================================
// Form Validation Errors
// =====================================

type FieldErrors = Partial<
  Record<
    keyof WasteCategoryFormValues,
    string
  >
>;

// =====================================
// Initial Form Values
// =====================================

function getInitialValues(
  category?: AdminWasteCategory
): WasteCategoryFormValues {
  return {
    name: category?.name ?? "",

    description:
      category?.description ?? "",

    image: category?.image ?? "",

    examples:
      category?.examples.join("\n") ?? "",

    pricePerKg:
      category
        ? String(category.pricePerKg)
        : "",

    isActive:
      category?.isActive ?? true,
  };
}

// =====================================
// Waste Category Form Dialog
// =====================================

export function WasteCategoryFormDialog({
  category,

  disabled = false,

  onSave,
}: WasteCategoryFormDialogProps) {
  const id = useId();

  const isEditing = Boolean(category);

  const [open, setOpen] =
    useState(false);

  const [values, setValues] =
    useState<WasteCategoryFormValues>(
      () => getInitialValues(category)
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
  // Reset Form
  // ===================================

  function resetForm() {
    setValues(
      getInitialValues(category)
    );

    setErrors({});

    setSubmissionError("");
  }

  // ===================================
  // Form Field Update
  // ===================================

  function updateField<
    TField extends keyof WasteCategoryFormValues
  >(
    field: TField,

    value: WasteCategoryFormValues[TField]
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
  // Submit Waste Category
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
      wasteCategoryFormSchema.safeParse(
        values
      );

    if (!result.success) {
      const fieldErrors: FieldErrors = {};

      for (const issue of result.error.issues) {
        const field = issue.path[0];

        if (
          field === "name" ||
          field === "description" ||
          field === "image" ||
          field === "examples" ||
          field === "pricePerKg" ||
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
        category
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
  // Form Interface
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
            : "Add Category"}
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
              ? "Edit waste category"
              : "Create waste category"}
          </DialogTitle>

          <DialogDescription>
            Configure waste classification,
            accepted materials and collection
            pricing.
          </DialogDescription>
        </DialogHeader>

        <form
          noValidate
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          {/* Category Name */}

          <div className="space-y-2">
            <Label htmlFor={`${id}-name`}>
              Category name *
            </Label>

            <Input
              id={`${id}-name`}
              value={values.name}
              disabled={isPending}
              maxLength={
                WASTE_CATEGORY_LIMITS.nameMaxLength
              }
              placeholder="e.g. Plastic Waste"
              aria-invalid={Boolean(errors.name)}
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

          {/* Category Description */}

          <div className="space-y-2">
            <Label htmlFor={`${id}-description`}>
              Description *
            </Label>

            <Textarea
              id={`${id}-description`}
              rows={4}
              value={values.description}
              disabled={isPending}
              maxLength={
                WASTE_CATEGORY_LIMITS.descriptionMaxLength
              }
              placeholder="Describe the accepted waste materials..."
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
              {WASTE_CATEGORY_LIMITS.descriptionMaxLength}
            </p>

            {errors.description && (
              <p role="alert" className="text-xs text-destructive">
                {errors.description}
              </p>
            )}
          </div>

          {/* Category Image URL */}

          <div className="space-y-2">
            <Label htmlFor={`${id}-image`}>
              Category image URL *
            </Label>

            <Input
              id={`${id}-image`}
              type="url"
              value={values.image}
              disabled={isPending}
              placeholder="https://example.com/category.jpg"
              aria-invalid={Boolean(errors.image)}
              onChange={(event) =>
                updateField(
                  "image",
                  event.target.value
                )
              }
            />

            <p className="text-xs text-muted-foreground">
              Enter a publicly accessible HTTP
              or HTTPS image URL.
            </p>

            {errors.image && (
              <p role="alert" className="text-xs text-destructive">
                {errors.image}
              </p>
            )}
          </div>

          {/* Collection Price */}

          <div className="space-y-2">
            <Label htmlFor={`${id}-price`}>
              Price per kilogram (BDT) *
            </Label>

            <Input
              id={`${id}-price`}
              type="text"
              inputMode="decimal"
              value={values.pricePerKg}
              disabled={isPending}
              placeholder="0.00"
              aria-invalid={
                Boolean(errors.pricePerKg)
              }
              onChange={(event) =>
                updateField(
                  "pricePerKg",
                  event.target.value
                )
              }
            />

            <p className="text-xs text-muted-foreground">
              Enter a nonnegative collection fee.
            </p>

            {errors.pricePerKg && (
              <p role="alert" className="text-xs text-destructive">
                {errors.pricePerKg}
              </p>
            )}
          </div>

          {/* Accepted Material Examples */}

          <div className="space-y-2">
            <Label htmlFor={`${id}-examples`}>
              Waste examples
            </Label>

            <Textarea
              id={`${id}-examples`}
              rows={5}
              value={values.examples}
              disabled={isPending}
              placeholder={
                "Plastic bottles\nFood containers\nPlastic packaging"
              }
              aria-invalid={
                Boolean(errors.examples)
              }
              onChange={(event) =>
                updateField(
                  "examples",
                  event.target.value
                )
              }
            />

            <p className="text-xs text-muted-foreground">
              Enter one example per line.
              Maximum 30 examples, with up to
              200 characters per example.
            </p>

            {errors.examples && (
              <p role="alert" className="text-xs text-destructive">
                {errors.examples}
              </p>
            )}
          </div>

          {/* Resource Availability */}

          <div className="flex items-center justify-between gap-4 rounded-xl border p-4">
            <div className="space-y-1">
              <Label htmlFor={`${id}-active`}>
                Active category
              </Label>

              <p className="text-xs text-muted-foreground">
                Available for future customer
                collection requests.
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

          {/* Submission Error */}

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
                  : "Create Category"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
