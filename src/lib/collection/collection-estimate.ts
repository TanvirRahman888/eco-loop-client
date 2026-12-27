import {
  COLLECTION_LIMITS,
} from "@/lib/collection/collection-constants";

import type {
  WasteItemFormValue,
} from "@/lib/collection/collection-form";

import type {
  WasteCategory,
} from "@/types/waste-category";

// =====================================
// Individual Item Estimate
// =====================================

export interface WasteItemEstimate {
  key: string;

  categoryName: string;

  estimatedWeight: number;

  pricePerKg: number;

  estimatedFee: number;
}

// =====================================
// Collection Estimate
// =====================================

export interface CollectionEstimateResult {
  items: WasteItemEstimate[];

  totalEstimatedWeight: number;

  totalEstimatedFee: number;

  validItemCount: number;

  isComplete: boolean;
}

// =====================================
// Validate Estimated Weight
// =====================================

function isValidWeight(
  value: number
): boolean {
  return (
    Number.isFinite(value) &&
    value >=
      COLLECTION_LIMITS.minEstimatedWeight &&
    value <=
      COLLECTION_LIMITS.maxWeightPerItem &&
    Math.abs(
      value * 100 -
        Math.round(value * 100)
    ) < 1e-7
  );
}

// =====================================
// Calculate Collection Estimate
// =====================================

export function calculateCollectionEstimate(
  items: readonly WasteItemFormValue[],

  categories: readonly WasteCategory[]
): CollectionEstimateResult {
  const categoryMap = new Map(
    categories.map(
      (category) => [
        category._id,
        category,
      ]
    )
  );

  const estimates: WasteItemEstimate[] = [];

  const usedCategoryIds = new Set<string>();

  let totalWeightUnits = 0;

  let totalFeeMinorUnits = 0;

  for (const item of items) {
    const category =
      categoryMap.get(item.categoryId);

    const weight =
      Number(item.estimatedWeight);

    if (
      !category ||
      !category.isActive ||
      usedCategoryIds.has(category._id) ||
      !isValidWeight(weight) ||
      !Number.isFinite(category.pricePerKg) ||
      category.pricePerKg < 0
    ) {
      continue;
    }

    const feeMinorUnits =
      Math.round(
        weight *
          category.pricePerKg *
          100
      );

    if (
      !Number.isSafeInteger(feeMinorUnits) ||
      !Number.isSafeInteger(
        totalFeeMinorUnits + feeMinorUnits
      )
    ) {
      continue;
    }

    usedCategoryIds.add(
      category._id
    );

    totalWeightUnits +=
      Math.round(weight * 100);

    totalFeeMinorUnits +=
      feeMinorUnits;

    estimates.push({
      key: item.key,

      categoryName: category.name,

      estimatedWeight: weight,

      pricePerKg: category.pricePerKg,

      estimatedFee:
        feeMinorUnits / 100,
    });
  }

  return {
    items: estimates,

    totalEstimatedWeight:
      totalWeightUnits / 100,

    totalEstimatedFee:
      totalFeeMinorUnits / 100,

    validItemCount:
      estimates.length,

    isComplete:
      items.length >=
        COLLECTION_LIMITS.minItems &&
      items.length <=
        COLLECTION_LIMITS.maxItems &&
      estimates.length ===
        items.length,
  };
}