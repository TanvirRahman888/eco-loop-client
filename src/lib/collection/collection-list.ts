import type {
  CollectionRequestListQuery,
} from "@/types/collection-request";

import type {
  RequestStatus,
  PaymentStatus,
  ProcessingStatus,
} from "@/types/status";

// =====================================
// Pagination Configuration
// =====================================

export const REQUEST_LIST_PAGE_SIZE = 10;

// =====================================
// Request Sorting Options
// =====================================

export const REQUEST_SORT_OPTIONS = {
  newest: {
    label: "Newest First",
    sortBy: "createdAt",
    sortOrder: "desc",
  },

  oldest: {
    label: "Oldest First",
    sortBy: "createdAt",
    sortOrder: "asc",
  },

  "updated-desc": {
    label: "Recently Updated",
    sortBy: "updatedAt",
    sortOrder: "desc",
  },

  "request-asc": {
    label: "Request Number: Ascending",
    sortBy: "requestNumber",
    sortOrder: "asc",
  },

  "pickup-asc": {
    label: "Preferred Pickup Date",
    sortBy: "preferredDate",
    sortOrder: "asc",
  },

  "fee-asc": {
    label: "Estimated Fee: Low to High",
    sortBy: "estimatedFee",
    sortOrder: "asc",
  },

  "fee-desc": {
    label: "Estimated Fee: High to Low",
    sortBy: "estimatedFee",
    sortOrder: "desc",
  },
} as const;

// =====================================
// Request Sort Type
// =====================================

export type RequestSortOption =
  keyof typeof REQUEST_SORT_OPTIONS;

// =====================================
// Request Listing Filter State
// =====================================

export interface RequestListFilters {
  search: string;

  status: RequestStatus | "all";

  paymentStatus: PaymentStatus | "all";

  processingStatus:
    | ProcessingStatus
    | "all";

  sort: RequestSortOption;

  page: number;
}

// =====================================
// Default Filters
// =====================================

export const DEFAULT_REQUEST_FILTERS:
  Readonly<RequestListFilters> =
    Object.freeze({
      search: "",

      status: "all",

      paymentStatus: "all",

      processingStatus: "all",

      sort: "newest",

      page: 1,
    });

// =====================================
// Build Request Query
// =====================================

export function buildRequestListQuery(
  filters: RequestListFilters
): CollectionRequestListQuery {
  const sorting =
    REQUEST_SORT_OPTIONS[filters.sort];

  const search =
    filters.search.trim();

  return {
    page: filters.page,

    limit: REQUEST_LIST_PAGE_SIZE,

    search: search || undefined,

    status:
      filters.status === "all"
        ? undefined
        : filters.status,

    paymentStatus:
      filters.paymentStatus === "all"
        ? undefined
        : filters.paymentStatus,

    processingStatus:
      filters.processingStatus === "all"
        ? undefined
        : filters.processingStatus,

    sortBy: sorting.sortBy,

    sortOrder: sorting.sortOrder,
  };
}

// =====================================
// Check Active Filters
// =====================================

export function hasActiveRequestFilters(
  filters: RequestListFilters
): boolean {
  return (
    filters.search.trim() !== "" ||
    filters.status !== "all" ||
    filters.paymentStatus !== "all" ||
    filters.processingStatus !== "all" ||
    filters.sort !== "newest"
  );
}

// =====================================
// Validate Sort Option
// =====================================

export function isRequestSortOption(
  value: string
): value is RequestSortOption {
  return Object.prototype.hasOwnProperty.call(
    REQUEST_SORT_OPTIONS,
    value
  );
}