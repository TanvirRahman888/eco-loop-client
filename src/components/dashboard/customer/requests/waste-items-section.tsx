import {
  PackagePlus,
  Plus,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  WasteItemFields,
} from "@/components/dashboard/customer/requests/waste-item-fields";

import {
  COLLECTION_LIMITS,
} from "@/lib/collection/collection-constants";

import type {
  WasteItemFormValue,
  CollectionFormErrors,
} from "@/lib/collection/collection-form";

import type {
  WasteCategory,
} from "@/types/waste-category";

// =====================================
// Waste Items Section Props
// =====================================

interface WasteItemsSectionProps {
  items: readonly WasteItemFormValue[];

  categories: readonly WasteCategory[];

  errors: CollectionFormErrors;

  disabled?: boolean;

  onAdd: () => void;

  onRemove: (key: string) => void;

  onUpdate: (
    key: string,

    changes: Partial<
      Omit<WasteItemFormValue, "key">
    >
  ) => void;
}

// =====================================
// Waste Items Section
// =====================================

export function WasteItemsSection({
  items,
  categories,
  errors,
  disabled = false,
  onAdd,
  onRemove,
  onUpdate,
}: WasteItemsSectionProps) {
  const maximumItems =
    Math.min(
      COLLECTION_LIMITS.maxItems,
      categories.length
    );

  const selectedCategoryIds =
    items
      .map(
        (item) => item.categoryId
      )
      .filter(Boolean);

  const canAdd =
    items.length < maximumItems;

  return (
    <section
      aria-labelledby="waste-items-heading"
      className="space-y-6 rounded-2xl border bg-card p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <PackagePlus
              className="size-5"
              aria-hidden="true"
            />
          </div>

          <div className="space-y-1">
            <h2
              id="waste-items-heading"
              className="text-lg font-bold"
            >
              Waste information
            </h2>

            <p className="text-sm text-muted-foreground">
              Select your waste categories
              and estimated quantities.
            </p>
          </div>
        </div>

        <span className="shrink-0 rounded-md bg-muted px-2 py-1 text-xs font-medium">
          {items.length} / {maximumItems}
        </span>
      </div>

      {errors.items && (
        <p
          role="alert"
          className="text-sm text-destructive"
        >
          {errors.items}
        </p>
      )}

      <div className="space-y-4">
        {items.map((item, index) => (
          <WasteItemFields
            key={item.key}
            item={item}
            index={index}
            categories={categories}
            selectedCategoryIds={
              selectedCategoryIds
            }
            errors={errors}
            canRemove={
              items.length >
              COLLECTION_LIMITS.minItems
            }
            disabled={disabled}
            onChange={(changes) =>
              onUpdate(
                item.key,
                changes
              )
            }
            onRemove={() =>
              onRemove(item.key)
            }
          />
        ))}
      </div>

      <Button
        type="button"
        variant="outline"
        disabled={
          disabled || !canAdd
        }
        onClick={onAdd}
        className="w-full border-dashed"
      >
        <Plus
          className="size-4"
          aria-hidden="true"
        />

        Add Another Waste Item
      </Button>

      {!canAdd && (
        <p className="text-center text-xs text-muted-foreground">
          The available waste item limit
          has been reached.
        </p>
      )}
    </section>
  );
}