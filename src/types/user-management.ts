
// =====================================
// Imports
// =====================================

import type {
  ApiSuccess,
  PaginationMeta,
  PaginationQuery,
  SearchQuery,
  SortOrder,
} from "@/types/api";

import type {
  UserRole,
  AccountStatus,
} from "@/types/status";

// =====================================
// Managed User
// =====================================

export interface ManagedUser {
  userId: string;

  name: string;

  email: string;

  phone: string;

  image: string | null;

  emailVerified: boolean;

  role: UserRole;

  accountStatus: AccountStatus;

  createdAt: string;

  updatedAt: string;
}

// =====================================
// Managed User List Query
// =====================================

export interface ManagedUserListQuery
  extends PaginationQuery,
    SearchQuery {
  role?: UserRole;

  accountStatus?: AccountStatus;

  sortOrder?: SortOrder;
}

// =====================================
// Active Operator List Query
// =====================================

export interface ActiveOperatorListQuery
  extends PaginationQuery,
    SearchQuery {
  sortOrder?: SortOrder;
}

// =====================================
// Managed User List Data
// =====================================

export interface ManagedUserListData {
  users: ManagedUser[];

  pagination: PaginationMeta;
}

// =====================================
// Operator Creation Input
// =====================================

export interface CreateOperatorInput {
  name: string;

  email: string;

  password: string;
}

// =====================================
// Provisioned Operator
// =====================================

export interface ProvisionedOperator {
  userId: string;

  name: string;

  email: string;

  role: "operator";

  accountStatus: "ACTIVE";
}

// =====================================
// Account Status Update Input
// =====================================

export interface UpdateAccountStatusInput {
  accountStatus: AccountStatus;
}

// =====================================
// Account Status Update Result
// =====================================

export interface UpdateAccountStatusResult {
  userId: string;

  name: string;

  email: string;

  role: UserRole;

  previousAccountStatus: AccountStatus;

  accountStatus: AccountStatus;

  changed: boolean;

  revokedSessions: number;
}

// =====================================
// Managed User List Response
// =====================================

export type ManagedUserListResponse =
  ApiSuccess<ManagedUserListData>;

// =====================================
// Managed User Detail Response
// =====================================

export type ManagedUserDetailResponse =
  ApiSuccess<ManagedUser>;

// =====================================
// Active Operator List Response
// =====================================

export type ActiveOperatorListResponse =
  ApiSuccess<ManagedUserListData>;

// =====================================
// Operator Creation Response
// =====================================

export type CreateOperatorResponse =
  ApiSuccess<ProvisionedOperator>;

// =====================================
// Account Status Update Response
// =====================================

export type UpdateAccountStatusResponse =
  ApiSuccess<UpdateAccountStatusResult>;
