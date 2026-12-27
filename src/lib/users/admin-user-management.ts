
import type {
  AccountStatus,
} from "@/types/status";

import type {
  SortOrder,
} from "@/types/api";

import type {
  ManagedUser,
} from "@/types/user-management";

// =====================================
// Administrator Managed Roles
// =====================================

export type ManagedAccountRole =
  | "customer"
  | "operator";

// =====================================
// Account Status Filter
// =====================================

export type AccountStatusFilter =
  | "all"
  | AccountStatus;

// =====================================
// User Management Filters
// =====================================

export interface AdminUserFilters {
  search: string;

  accountStatus: AccountStatusFilter;

  sortOrder: SortOrder;

  page: number;

  limit: number;
}

// =====================================
// User Management Limits
// =====================================

export const ADMIN_USER_LIMITS =
  Object.freeze({
    searchMaxLength: 100,

    defaultPageSize: 10,

    maxPageSize: 100,

    maxPage: 10000,

    searchDebounceMs: 350,
  });

// =====================================
// Default User Management Filters
// =====================================

export const DEFAULT_ADMIN_USER_FILTERS:
  Readonly<AdminUserFilters> =
  Object.freeze({
    search: "",

    accountStatus: "all",

    sortOrder: "desc",

    page: 1,

    limit:
      ADMIN_USER_LIMITS.defaultPageSize,
  });

// =====================================
// User Management Page Configuration
// =====================================

export const ADMIN_USER_CONFIG = {
  customer: {
    title: "Customer Management",

    singular: "customer",

    plural: "customers",

    description:
      "View registered customer accounts and manage their account availability.",

    searchPlaceholder:
      "Search customers by name or email...",
  },

  operator: {
    title: "Operator Management",

    singular: "operator",

    plural: "operators",

    description:
      "Create and manage collection operator accounts and monitor their availability.",

    searchPlaceholder:
      "Search operators by name or email...",
  },
} as const;

// =====================================
// Account Status Filter Options
// =====================================

export const ACCOUNT_STATUS_OPTIONS = [
  {
    value: "all",

    label: "All account statuses",
  },

  {
    value: "ACTIVE",

    label: "Active accounts",
  },

  {
    value: "INACTIVE",

    label: "Inactive accounts",
  },
] as const;

// =====================================
// Account Sorting Options
// =====================================

export const USER_SORT_OPTIONS = [
  {
    value: "desc",

    label: "Newest first",
  },

  {
    value: "asc",

    label: "Oldest first",
  },
] as const;

// =====================================
// User Identifier Validation
// =====================================

export function isValidManagedUserId(
  id: string
): boolean {
  return /^[A-Za-z0-9_-]{1,128}$/.test(id);
}

// =====================================
// Managed Account Role Validation
// =====================================

export function isManagedAccountRole(
  role: unknown
): role is ManagedAccountRole {
  return (
    role === "customer" ||
    role === "operator"
  );
}

// =====================================
// Account Status Validation
// =====================================

export function isValidAccountStatus(
  status: unknown
): status is AccountStatus {
  return (
    status === "ACTIVE" ||
    status === "INACTIVE"
  );
}

// =====================================
// Active Filter Detection
// =====================================

export function hasActiveUserFilters(
  filters: AdminUserFilters
): boolean {
  return (
    filters.search.trim().length > 0 ||
    filters.accountStatus !== "all" ||
    filters.sortOrder !==
      DEFAULT_ADMIN_USER_FILTERS.sortOrder
  );
}

// =====================================
// Build Backend User Listing Query
// =====================================

export function buildAdminUserQuery(
  role: ManagedAccountRole,

  filters: AdminUserFilters
) {
  const search = filters.search
    .trim()
    .slice(
      0,
      ADMIN_USER_LIMITS.searchMaxLength
    );

  const page =
    Number.isSafeInteger(filters.page) &&
    filters.page >= 1 &&
    filters.page <= ADMIN_USER_LIMITS.maxPage
      ? filters.page
      : 1;

  const limit =
    Number.isSafeInteger(filters.limit) &&
    filters.limit >= 1 &&
    filters.limit <=
      ADMIN_USER_LIMITS.maxPageSize
      ? filters.limit
      : ADMIN_USER_LIMITS.defaultPageSize;

  return {
    page,

    limit,

    role,

    search: search || undefined,

    accountStatus:
      filters.accountStatus === "all"
        ? undefined
        : filters.accountStatus,

    sortOrder: filters.sortOrder,
  };
}

// =====================================
// Determine Next Account Status
// =====================================

export function getNextAccountStatus(
  currentStatus: AccountStatus
): AccountStatus {
  return currentStatus === "ACTIVE"
    ? "INACTIVE"
    : "ACTIVE";
}

// =====================================
// Basic Account Status Management Guard
// =====================================

export function canManageAccountStatus(
  user: ManagedUser,

  administratorId: string
): boolean {
  return (
    isManagedAccountRole(user.role) &&
    isValidManagedUserId(user.userId) &&
    isValidAccountStatus(user.accountStatus) &&
    user.userId !== administratorId
  );
}

// =====================================
// Account Status Action Label
// =====================================

export function getAccountStatusActionLabel(
  currentStatus: AccountStatus
): string {
  return currentStatus === "ACTIVE"
    ? "Deactivate Account"
    : "Activate Account";
}

// =====================================
// Account Status Success Message
// =====================================

export function getAccountStatusSuccessMessage(
  status: AccountStatus
): string {
  return status === "ACTIVE"
    ? "Account activated successfully."
    : "Account deactivated successfully.";
}
