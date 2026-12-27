"use client";

import {
  Trash2,
  Recycle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  WasteImageField,
} from "@/components/dashboard/customer/requests/waste-image-field";

import {
  COLLECTION_LIMITS,
} from "@/lib/collection/collection-constants";

import {
  formatCurrency,
} from "@/lib/formatters";

import type {
  WasteItemFormValue,
  CollectionFormErrors,
} from "@/lib/collection/collection-form";

import type {
  WasteCategory,
} from "@/types/waste-category";

// =====================================
// Waste Item Fields Props
// =====================================

interface WasteItemFieldsProps {
  item: WasteItemFormValue;

  index: number;

  categories: readonly WasteCategory[];

  selectedCategoryIds: readonly string[];

  errors: CollectionFormErrors;

  canRemove: boolean;

  disabled?: boolean;

  onChange: (
    changes: Partial<
      Omit<WasteItemFormValue, "key">
    >
  ) => void;

  onRemove: () => void;
}

// =====================================
// Waste Item Fields
// =====================================

export function WasteItemFields({
  item,
  index,
  categories,
  selectedCategoryIds,
  errors,
  canRemove,
  disabled = false,
  onChange,
  onRemove,
}: WasteItemFieldsProps) {
  const category =
    categories.find(
      (entry) =>
        entry._id === item.categoryId
    );

  const prefix =
    `items.${index}`;

  const inputId =
    `waste-${item.key}`;

  return (
    <article className="space-y-5 rounded-xl border bg-background p-4 sm:p-5">

      {/* Item Header */}

      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Recycle
            className="size-5 text-primary"
            aria-hidden="true"
          />

          <h3 className="font-semibold">
            Waste item {index + 1}
          </h3>
        </div>

        {canRemove && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            disabled={disabled}
            aria-label={`Remove waste item ${index + 1}`}
            onClick={onRemove}
            className="text-destructive"
          >
            <Trash2 className="size-4" />
          </Button>
        )}
      </div>

      {/* Category */}

      <div className="space-y-2">
        <Label htmlFor={`${inputId}-category`}>
          Waste category *
        </Label>

        <Select
          value={item.categoryId}
          disabled={disabled}
          onValueChange={(value) =>
            onChange({
              categoryId: value,
            })
          }
        >
          <SelectTrigger
            id={`${inputId}-category`}
            aria-invalid={Boolean(
              errors[`${prefix}.categoryId`]
            )}
            className="w-full"
          >
            <SelectValue placeholder="Select a waste category" />
          </SelectTrigger>

          <SelectContent>
            {categories.map(
              (entry) => (
                <SelectItem
                  key={entry._id}
                  value={entry._id}
                  disabled={
                    entry._id !==
                      item.categoryId &&
                    selectedCategoryIds.includes(
                      entry._id
                    )
                  }
                >
                  {entry.name}
                </SelectItem>
              )
            )}
          </SelectContent>
        </Select>

        {errors[`${prefix}.categoryId`] && (
          <p className="text-xs text-destructive">
            {errors[`${prefix}.categoryId`]}
          </p>
        )}

        {category && (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {category.description}
          </p>
        )}
      </div>

      {/* Weight And Collection Rate */}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={`${inputId}-weight`}>
            Estimated weight (kg) *
          </Label>

          <Input
            id={`${inputId}-weight`}
            type="number"
            inputMode="decimal"
            min={
              COLLECTION_LIMITS.minEstimatedWeight
            }
            max={
              COLLECTION_LIMITS.maxWeightPerItem
            }
            step="0.01"
            required
            value={item.estimatedWeight}
            disabled={disabled}
            placeholder="0.00"
            aria-invalid={Boolean(
              errors[`${prefix}.estimatedWeight`]
            )}
            onChange={(event) =>
              onChange({
                estimatedWeight:
                  event.target.value,
              })
            }
          />

          {errors[`${prefix}.estimatedWeight`] && (
            <p className="text-xs text-destructive">
              {errors[`${prefix}.estimatedWeight`]}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor={`${inputId}-rate`}>
            Collection rate / kg
          </Label>

          <Input
            id={`${inputId}-rate`}
            readOnly
            value={
              category
                ? formatCurrency(
                    category.pricePerKg
                  )
                : "—"
            }
            className="bg-muted/40"
          />
        </div>
      </div>

      {/* Description */}

      <div className="space-y-2">
        <Label htmlFor={`${inputId}-description`}>
          Waste description (optional)
        </Label>

        <Textarea
          id={`${inputId}-description`}
          value={item.description}
          disabled={disabled}
          maxLength={
            COLLECTION_LIMITS.maxDescriptionLength
          }
          placeholder="Describe the waste materials..."
          rows={3}
          aria-invalid={Boolean(
            errors[`${prefix}.description`]
          )}
          onChange={(event) =>
            onChange({
              description:
                event.target.value,
            })
          }
        />

        <p className="text-xs text-muted-foreground">
          {item.description.length}/
          {COLLECTION_LIMITS.maxDescriptionLength}
        </p>

        {errors[`${prefix}.description`] && (
          <p className="text-xs text-destructive">
            {errors[`${prefix}.description`]}
          </p>
        )}
      </div>

      {/* Photograph */}

      <WasteImageField
        id={`${inputId}-image`}
        value={item.wasteImage}
        error={
          errors[`${prefix}.wasteImage`]
        }
        disabled={disabled}
        onChange={(value) =>
          onChange({
            wasteImage: value,
          })
        }
      />

    </article>
  );
}