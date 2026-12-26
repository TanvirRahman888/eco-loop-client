
// =====================================
// Imports
// =====================================

import type {
  ApiSuccess,
  PaginatedApiSuccess,
  PaginationQuery,
  SortingQuery,
  SearchQuery,
  ResourceRemovalAction,
} from "@/types/api";

// =====================================
// Public Waste Category
// =====================================

export interface WasteCategory {
  _id: string;

  name: string;

  slug: string;

  description: string;

  image: string;

  examples: string[];

  pricePerKg: number;

  isActive: boolean;

  createdAt: string;

  updatedAt: string;
}

// =====================================
// Administrator Waste Category
// =====================================

export interface AdminWasteCategory
  extends WasteCategory {
  imagePublicId: string | null;

  createdBy: string;
}

// =====================================
// Waste Category Sorting Fields
// =====================================

export type WasteCategorySortField =
  | "name"
  | "pricePerKg"
  | "createdAt"
  | "updatedAt";

// =====================================
// Public Waste Category Query
// =====================================

export interface WasteCategoryListQuery
  extends PaginationQuery,
    SortingQuery<WasteCategorySortField>,
    SearchQuery {}

// =====================================
// Administrator Waste Category Query
// =====================================

export interface AdminWasteCategoryListQuery
  extends WasteCategoryListQuery {
  isActive?: boolean;
}

// =====================================
// Create Waste Category Input
// =====================================

export interface CreateWasteCategoryInput {
  name: string;

  description: string;

  image: string;

  imagePublicId?: string | null;

  examples?: string[];

  pricePerKg: number;

  isActive?: boolean;
}

// =====================================
// Update Waste Category Input
// =====================================

export type UpdateWasteCategoryInput =
  Partial<CreateWasteCategoryInput>;

// =====================================
// Waste Category Removal Result
// =====================================

export interface RemoveWasteCategoryResult {
  action: ResourceRemovalAction;

  category: AdminWasteCategory;
}

// =====================================
// Public Response Contracts
// =====================================

export type WasteCategoryListResponse =
  PaginatedApiSuccess<WasteCategory>;

export type WasteCategoryDetailResponse =
  ApiSuccess<WasteCategory>;

// =====================================
// Administrator Response Contracts
// =====================================

export type AdminWasteCategoryListResponse =
  PaginatedApiSuccess<AdminWasteCategory>;

export type AdminWasteCategoryDetailResponse =
  ApiSuccess<AdminWasteCategory>;

export type CreateWasteCategoryResponse =
  ApiSuccess<AdminWasteCategory>;

export type UpdateWasteCategoryResponse =
  ApiSuccess<AdminWasteCategory>;

export type RemoveWasteCategoryResponse =
  ApiSuccess<RemoveWasteCategoryResult>;
