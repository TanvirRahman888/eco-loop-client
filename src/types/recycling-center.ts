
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
// Active Recycling Center
// =====================================

export interface RecyclingCenter {
  _id: string;

  name: string;

  address: string;

  city: string;

  phone: string;

  email: string;

  description: string;

  acceptedCategories: string[];

  isActive: boolean;

  createdAt: string;

  updatedAt: string;
}

// =====================================
// Administrator Recycling Center
// =====================================

export interface AdminRecyclingCenter
  extends RecyclingCenter {
  createdBy: string;
}

// =====================================
// Recycling Center Sorting Fields
// =====================================

export type RecyclingCenterSortField =
  | "name"
  | "city"
  | "createdAt"
  | "updatedAt";

// =====================================
// Active Recycling Center Query
// =====================================

export interface RecyclingCenterListQuery
  extends PaginationQuery,
    SortingQuery<RecyclingCenterSortField>,
    SearchQuery {
  city?: string;

  categoryId?: string;
}

// =====================================
// Administrator Recycling Center Query
// =====================================

export interface AdminRecyclingCenterListQuery
  extends RecyclingCenterListQuery {
  isActive?: boolean;
}

// =====================================
// Create Recycling Center Input
// =====================================

export interface CreateRecyclingCenterInput {
  name: string;

  address: string;

  city: string;

  phone?: string;

  email?: string;

  description?: string;

  acceptedCategories?: string[];

  isActive?: boolean;
}

// =====================================
// Update Recycling Center Input
// =====================================

export type UpdateRecyclingCenterInput =
  Partial<CreateRecyclingCenterInput>;

// =====================================
// Recycling Center Removal Result
// =====================================

export interface RemoveRecyclingCenterResult {
  action: ResourceRemovalAction;

  recyclingCenter: AdminRecyclingCenter;
}

// =====================================
// Active Recycling Center Responses
// =====================================

export type RecyclingCenterListResponse =
  PaginatedApiSuccess<RecyclingCenter>;

export type RecyclingCenterDetailResponse =
  ApiSuccess<RecyclingCenter>;

// =====================================
// Administrator Response Contracts
// =====================================

export type AdminRecyclingCenterListResponse =
  PaginatedApiSuccess<AdminRecyclingCenter>;

export type AdminRecyclingCenterDetailResponse =
  ApiSuccess<AdminRecyclingCenter>;

export type CreateRecyclingCenterResponse =
  ApiSuccess<AdminRecyclingCenter>;

export type UpdateRecyclingCenterResponse =
  ApiSuccess<AdminRecyclingCenter>;

export type RemoveRecyclingCenterResponse =
  ApiSuccess<RemoveRecyclingCenterResult>;
