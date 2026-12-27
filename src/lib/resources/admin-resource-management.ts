
import type {
  PaginationMeta,
  SortOrder,
} from "@/types/api";

// =====================================
// Managed Resource Types
// =====================================

export type ManagedResourceType =
  | "waste-category"
  | "service-area"
  | "recycling-center";

// =====================================
// Common Resource Properties
// =====================================

export interface ManagedResource {
  _id: string;

  name: string;

  description: string;

  isActive: boolean;

  createdAt: string;

  updatedAt: string;
}

// =====================================
// Resource Status Filter
// =====================================

export type ResourceStatusFilter =
  | "all"
  | "active"
  | "inactive";

// =====================================
// Resource Action Types
// =====================================

export type ResourceAction =
  | "activate"
  | "deactivate"
  | "remove";

// =====================================
// Resource Sort Option
// =====================================

export interface ResourceSortOption<
  TSort extends string
> {
  value: TSort;

  label: string;
}

// =====================================
// Resource Management Filters
// =====================================

export interface AdminResourceFilters<
  TSort extends string
> {
  search: string;

  status: ResourceStatusFilter;

  sortBy: TSort;

  sortOrder: SortOrder;

  page: number;

  limit: number;
}

// =====================================
// Resource Listing Data
// =====================================

export interface AdminResourceListData<
  TResource extends ManagedResource
> {
  items: TResource[];

  pagination: PaginationMeta;
}

// =====================================
// Resource Management Limits
// =====================================

export const ADMIN_RESOURCE_LIMITS =
  Object.freeze({
    searchMaxLength: 100,

    searchDebounceMs: 350,

    pageSize: 10,

    maxPageSize: 100,

    maxPage: 100000,
  });

// =====================================
// Resource Management Configuration
// =====================================

export const ADMIN_RESOURCE_CONFIG = {
  "waste-category": {
    title: "Waste Categories",

    singular: "waste category",

    plural: "waste categories",

    description:
      "Manage waste classifications, accepted materials and collection pricing.",

    searchPlaceholder:
      "Search waste categories...",

    createLabel: "Add Category",
  },

  "service-area": {
    title: "Service Areas",

    singular: "service area",

    plural: "service areas",

    description:
      "Manage the areas and cities covered by EcoLoop collection services.",

    searchPlaceholder:
      "Search service areas...",

    createLabel: "Add Service Area",
  },

  "recycling-center": {
    title: "Recycling Centers",

    singular: "recycling center",

    plural: "recycling centers",

    description:
      "Manage recycling facilities and their operational availability.",

    searchPlaceholder:
      "Search recycling centers...",

    createLabel: "Add Recycling Center",
  },
} as const;

// =====================================
// Waste Category Sorting
// =====================================

export const WASTE_CATEGORY_SORT_OPTIONS = [
  {
    value: "createdAt",
    label: "Date created",
  },
  {
    value: "updatedAt",
    label: "Last updated",
  },
  {
    value: "name",
    label: "Category name",
  },
  {
    value: "pricePerKg",
    label: "Price per kg",
  },
] as const;

// =====================================
// Service Area Sorting
// =====================================

export const SERVICE_AREA_SORT_OPTIONS = [
  {
    value: "createdAt",
    label: "Date created",
  },
  {
    value: "updatedAt",
    label: "Last updated",
  },
  {
    value: "name",
    label: "Area name",
  },
  {
    value: "city",
    label: "City or district",
  },
] as const;


// =====================================
// Recycling Center Sorting
// =====================================

export const RECYCLING_CENTER_SORT_OPTIONS = [
  {
    value: "createdAt",

    label: "Date created",
  },

  {
    value: "updatedAt",

    label: "Last updated",
  },

  {
    value: "name",

    label: "Center name",
  },

  {
    value: "city",

    label: "City or district",
  },
] as const;


// =====================================
// Default Resource Filters
// =====================================

export function createDefaultResourceFilters<
  TSort extends string
>(
  defaultSort: TSort
): AdminResourceFilters<TSort> {
  return {
    search: "",

    status: "all",

    sortBy: defaultSort,

    sortOrder: "desc",

    page: 1,

    limit: ADMIN_RESOURCE_LIMITS.pageSize,
  };
}

// =====================================
// Resource Identifier Validation
// =====================================

export function isValidResourceId(
  id: string
): boolean {
  return /^[a-fA-F0-9]{24}$/.test(id);
}

// =====================================
// Resource Response Validation
// =====================================

export function isValidManagedResource(
  resource: ManagedResource
): boolean {
  return Boolean(
    resource &&
    typeof resource._id === "string" &&
    isValidResourceId(resource._id) &&
    typeof resource.name === "string" &&
    resource.name.trim() &&
    typeof resource.description === "string" &&
    typeof resource.isActive === "boolean"
  );
}

// =====================================
// Active Filter Detection
// =====================================

export function hasActiveResourceFilters<
  TSort extends string
>(
  filters: AdminResourceFilters<TSort>,

  defaultSort: TSort
): boolean {
  return (
    filters.search.trim().length > 0 ||
    filters.status !== "all" ||
    filters.sortBy !== defaultSort ||
    filters.sortOrder !== "desc"
  );
}

// =====================================
// Build Administrator Resource Query
// =====================================

export function buildAdminResourceQuery<
  TSort extends string
>(
  filters: AdminResourceFilters<TSort>
) {
  const search = filters.search
    .trim()
    .slice(
      0,
      ADMIN_RESOURCE_LIMITS.searchMaxLength
    );

  const page =
    Number.isSafeInteger(filters.page) &&
    filters.page >= 1 &&
    filters.page <=
      ADMIN_RESOURCE_LIMITS.maxPage
      ? filters.page
      : 1;

  const limit =
    Number.isSafeInteger(filters.limit) &&
    filters.limit >= 1 &&
    filters.limit <=
      ADMIN_RESOURCE_LIMITS.maxPageSize
      ? filters.limit
      : ADMIN_RESOURCE_LIMITS.pageSize;

  return {
    page,

    limit,

    search: search || undefined,

    sortBy: filters.sortBy,

    sortOrder: filters.sortOrder,

    isActive:
      filters.status === "all"
        ? undefined
        : filters.status === "active",
  };
}

// =====================================
// Resource Action Configuration
// =====================================

export const RESOURCE_ACTION_LABELS =
  Object.freeze({
    activate: "Activate",

    deactivate: "Deactivate",

    remove: "Remove",
  } satisfies Record<
    ResourceAction,
    string
  >);

// =====================================
// Resource Action Eligibility
// =====================================

export function canPerformResourceAction(
  resource: ManagedResource,

  action: ResourceAction
): boolean {
  if (!isValidManagedResource(resource)) {
    return false;
  }

  switch (action) {
    case "activate":
      return !resource.isActive;

    case "deactivate":
      return resource.isActive;

    case "remove":
      return true;
  }
}
