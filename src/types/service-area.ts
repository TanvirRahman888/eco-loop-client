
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
// Public Service Area
// =====================================

export interface ServiceArea {
  _id: string;

  name: string;

  city: string;

  description: string;

  isActive: boolean;

  createdAt: string;

  updatedAt: string;
}

// =====================================
// Administrator Service Area
// =====================================

export interface AdminServiceArea
  extends ServiceArea {
  createdBy: string;
}

// =====================================
// Service Area Sorting Fields
// =====================================

export type ServiceAreaSortField =
  | "name"
  | "city"
  | "createdAt"
  | "updatedAt";

// =====================================
// Public Service Area Query
// =====================================

export interface ServiceAreaListQuery
  extends PaginationQuery,
    SortingQuery<ServiceAreaSortField>,
    SearchQuery {
  city?: string;
}

// =====================================
// Administrator Service Area Query
// =====================================

export interface AdminServiceAreaListQuery
  extends ServiceAreaListQuery {
  isActive?: boolean;
}

// =====================================
// Create Service Area Input
// =====================================

export interface CreateServiceAreaInput {
  name: string;

  city: string;

  description: string;

  isActive?: boolean;
}

// =====================================
// Update Service Area Input
// =====================================

export type UpdateServiceAreaInput =
  Partial<CreateServiceAreaInput>;

// =====================================
// Service Area Removal Result
// =====================================

export interface RemoveServiceAreaResult {
  action: ResourceRemovalAction;

  serviceArea: AdminServiceArea;
}

// =====================================
// Public Response Contracts
// =====================================

export type ServiceAreaListResponse =
  PaginatedApiSuccess<ServiceArea>;

export type ServiceAreaDetailResponse =
  ApiSuccess<ServiceArea>;

// =====================================
// Administrator Response Contracts
// =====================================

export type AdminServiceAreaListResponse =
  PaginatedApiSuccess<AdminServiceArea>;

export type AdminServiceAreaDetailResponse =
  ApiSuccess<AdminServiceArea>;

export type CreateServiceAreaResponse =
  ApiSuccess<AdminServiceArea>;

export type UpdateServiceAreaResponse =
  ApiSuccess<AdminServiceArea>;

export type RemoveServiceAreaResponse =
  ApiSuccess<RemoveServiceAreaResult>;
