
// =====================================
// Imports
// =====================================

import type {
  ApiSuccess,
} from "@/types/api";

import type {
  UserRole,
  AccountStatus,
  RequestStatus,
  PaymentStatus,
  ProcessingStatus,
} from "@/types/status";

// =====================================
// Dashboard Query
// =====================================

export interface DashboardQuery {
  recentLimit?: number;
}

// =====================================
// Request Dashboard Statistics
// =====================================

export interface RequestDashboardStats {
  totalRequests: number;

  activeRequests: number;

  completedRequests: number;

  rejectedRequests: number;

  cancelledRequests: number;

  awaitingPaymentRequests: number;

  pendingRecyclingRequests: number;

  pendingCompletionRequests: number;

  statusBreakdown: Record<
    RequestStatus,
    number
  >;
}

// =====================================
// Environmental Dashboard Statistics
// =====================================

export interface EnvironmentalDashboardStats {
  totalCollectedWeight: number;

  totalRecyclableWeight: number;

  totalNonRecyclableWeight: number;

  totalProcessedWeight: number;

  recyclingRate: number;

  weightUnit: "kg";
}

// =====================================
// Financial Dashboard Statistics
// =====================================

export interface FinancialDashboardStats {
  currency: "BDT";

  successfulPayments: number;

  totalPaidAmount: number;

  totalPaidAmountInMinorUnits: number;
}

// =====================================
// Recent Dashboard Collection Request
// =====================================

export interface RecentDashboardRequest {
  _id: string;

  requestNumber: string;

  status: RequestStatus;

  paymentStatus: PaymentStatus;

  processingStatus: ProcessingStatus;

  estimatedWeight: number;

  actualWeight: number | null;

  estimatedFee: number;

  finalFee: number | null;

  createdAt: string;

  updatedAt: string;

  completedAt: string | null;
}

// =====================================
// Operator Assignment Statistics
// =====================================

export interface OperatorAssignmentStats {
  totalAssignedRequests: number;

  pendingPickups: number;

  scheduledPickups: number;

  collectedRequests: number;

  pendingPayments: number;

  pendingRecycling: number;

  pendingCompletion: number;

  completedRequests: number;
}

// =====================================
// User Dashboard Statistics
// =====================================

export interface UserDashboardStats {
  totalUsers: number;

  roleBreakdown: Record<
    UserRole,
    number
  >;

  accountStatusBreakdown: Record<
    AccountStatus,
    number
  >;

  unknownRoleUsers: number;

  unknownAccountStatusUsers: number;
}

// =====================================
// Resource Dashboard Statistics
// =====================================

export interface ResourceDashboardStats {
  total: number;

  active: number;

  inactive: number;
}

// =====================================
// Administrator Resource Statistics
// =====================================

export interface AdminResourceDashboardStats {
  wasteCategories: ResourceDashboardStats;

  serviceAreas: ResourceDashboardStats;

  recyclingCenters: ResourceDashboardStats;
}

// =====================================
// Base Dashboard Data
// =====================================

export interface BaseDashboardData {
  generatedAt: string;

  requests: RequestDashboardStats;

  environmentalImpact:
    EnvironmentalDashboardStats;

  recentRequests: RecentDashboardRequest[];
}

// =====================================
// Customer Dashboard Data
// =====================================

export interface CustomerDashboardData
  extends BaseDashboardData {
  role: "customer";

  financial: FinancialDashboardStats;

  unreadNotifications: number;
}

// =====================================
// Operator Dashboard Data
// =====================================

export interface OperatorDashboardData
  extends BaseDashboardData {
  role: "operator";

  assignments: OperatorAssignmentStats;

  unreadNotifications: number;
}

// =====================================
// Administrator Dashboard Data
// =====================================

export interface AdminDashboardData
  extends BaseDashboardData {
  role: "admin";

  users: UserDashboardStats;

  financial: FinancialDashboardStats;

  resources: AdminResourceDashboardStats;
}

// =====================================
// Combined Dashboard Data
// =====================================

export type DashboardData =
  | CustomerDashboardData
  | OperatorDashboardData
  | AdminDashboardData;

// =====================================
// Role-Based Dashboard Data
// =====================================

export type DashboardDataByRole<
  TRole extends UserRole
> = Extract<
  DashboardData,
  { role: TRole }
>;

// =====================================
// Customer Dashboard Response
// =====================================

export type CustomerDashboardResponse =
  ApiSuccess<CustomerDashboardData>;

// =====================================
// Operator Dashboard Response
// =====================================

export type OperatorDashboardResponse =
  ApiSuccess<OperatorDashboardData>;

// =====================================
// Administrator Dashboard Response
// =====================================

export type AdminDashboardResponse =
  ApiSuccess<AdminDashboardData>;

// =====================================
// Combined Dashboard Response
// =====================================

export type DashboardResponse =
  ApiSuccess<DashboardData>;
