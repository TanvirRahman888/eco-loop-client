
// =====================================
// Imports
// =====================================

import type {
  ApiSuccess,
  PaginatedApiSuccess,
  PaginationQuery,
  SortingQuery,
  SearchQuery,
} from "@/types/api";

import type {
  RequestStatus,
  PaymentStatus,
  ProcessingStatus,
} from "@/types/status";

// =====================================
// Pickup Time Slots
// =====================================

export type PickupTimeSlot =
  | "08:00-10:00"
  | "10:00-12:00"
  | "12:00-14:00"
  | "14:00-16:00"
  | "16:00-18:00";

// =====================================
// Customer Snapshot
// =====================================

export interface CustomerSnapshot {
  name: string;

  email: string;

  phone: string;
}

// =====================================
// Operator Snapshot
// =====================================

export interface OperatorSnapshot {
  name: string;

  email: string;

  phone: string;
}

// =====================================
// Recycling Information
// =====================================

export interface RecyclingInformation {
  recyclableWeight: number;

  nonRecyclableWeight: number;

  recyclingCenterId: string | null;

  recyclingCenterName: string;

  notes: string;

  status: ProcessingStatus;

  processedAt: string | null;
}

// =====================================
// Collection Request Waste Item
// =====================================

export interface WasteItem {
  _id: string;

  categoryId: string;

  categoryName: string;

  categoryImage: string;

  pricePerKg: number;

  estimatedWeight: number;

  actualWeight: number | null;

  description: string;

  wasteImage: string;

  estimatedFee: number;

  finalFee: number | null;

  recycling: RecyclingInformation;
}

// =====================================
// Pickup Information
// =====================================

export interface PickupInformation {
  address: string;

  areaId: string;

  areaName: string;

  city: string;

  preferredDate: string;

  preferredTimeSlot: PickupTimeSlot;

  instructions: string;
}

// =====================================
// Schedule Information
// =====================================

export interface ScheduleInformation {
  confirmedDate: string | null;

  confirmedTimeSlot: PickupTimeSlot | null;

  scheduledAt: string | null;
}

// =====================================
// Collection Information
// =====================================

export interface CollectionInformation {
  collectedAt: string | null;

  proofImage: string;

  notes: string;
}

// =====================================
// Pricing Information
// =====================================

export interface PricingInformation {
  currency: "BDT";

  totalEstimatedWeight: number;

  totalActualWeight: number | null;

  estimatedFee: number;

  finalFee: number | null;
}

// =====================================
// Request Status History
// =====================================

export interface RequestStatusHistory {
  status: RequestStatus;

  changedBy: string | null;

  note: string;

  changedAt: string;
}

// =====================================
// Collection Request
// =====================================

export interface CollectionRequest {
  _id: string;

  requestNumber: string;

  customerId: string;

  customer: CustomerSnapshot;

  operatorId: string | null;

  operator: OperatorSnapshot;

  items: WasteItem[];

  pickup: PickupInformation;

  schedule: ScheduleInformation;

  collectionDetails: CollectionInformation;

  pricing: PricingInformation;

  status: RequestStatus;

  paymentStatus: PaymentStatus;

  processingStatus: ProcessingStatus;

  approvedBy: string | null;

  approvedAt: string | null;

  assignedBy: string | null;

  assignedAt: string | null;

  rejectionReason: string;

  rejectedBy: string | null;

  rejectedAt: string | null;

  cancellationReason: string;

  cancelledBy: string | null;

  cancelledAt: string | null;

  completedAt: string | null;

  statusHistory: RequestStatusHistory[];

  createdAt: string;

  updatedAt: string;
}

// =====================================
// Collection Request Sorting Fields
// =====================================

export type CollectionRequestSortField =
  | "createdAt"
  | "updatedAt"
  | "requestNumber"
  | "preferredDate"
  | "estimatedFee"
  | "finalFee";

// =====================================
// Common Collection Request Query
// =====================================

export interface CollectionRequestListQuery
  extends PaginationQuery,
    SortingQuery<CollectionRequestSortField>,
    SearchQuery {
  status?: RequestStatus;

  paymentStatus?: PaymentStatus;

  processingStatus?: ProcessingStatus;

  areaId?: string;

  categoryId?: string;
}

// =====================================
// Customer Collection Request Query
// =====================================

export type CustomerCollectionRequestQuery =
  CollectionRequestListQuery;

// =====================================
// Operator Collection Request Query
// =====================================

export type OperatorCollectionRequestQuery =
  CollectionRequestListQuery;

// =====================================
// Administrator Collection Request Query
// =====================================

export interface AdminCollectionRequestQuery
  extends CollectionRequestListQuery {
  customerId?: string;

  operatorId?: string;
}

// =====================================
// Create Waste Item Input
// =====================================

export interface CreateWasteItemInput {
  categoryId: string;

  estimatedWeight: number;

  description?: string;

  wasteImage: string;
}

// =====================================
// Create Pickup Information Input
// =====================================

export interface CreatePickupInformationInput {
  address: string;

  areaId: string;

  preferredDate: string;

  preferredTimeSlot: PickupTimeSlot;

  instructions?: string;
}

// =====================================
// Create Collection Request Input
// =====================================

export interface CreateCollectionRequestInput {
  contactPhone: string;

  items: CreateWasteItemInput[];

  pickup: CreatePickupInformationInput;
}

// =====================================
// Cancel Collection Request Input
// =====================================

export interface CancelCollectionRequestInput {
  reason: string;
}

// =====================================
// Approve Collection Request Input
// =====================================

export interface ApproveCollectionRequestInput {
  operatorId: string;
}

// =====================================
// Reject Collection Request Input
// =====================================

export interface RejectCollectionRequestInput {
  reason: string;
}

// =====================================
// Reassign Operator Input
// =====================================

export interface ReassignOperatorInput {
  operatorId: string;

  reason: string;
}

// =====================================
// Schedule Collection Request Input
// =====================================

export interface ScheduleCollectionRequestInput {
  confirmedDate: string;

  confirmedTimeSlot: PickupTimeSlot;
}

// =====================================
// Actual Waste Item Input
// =====================================

export interface ActualWasteItemInput {
  categoryId: string;

  actualWeight: number;
}

// =====================================
// Collect Waste Input
// =====================================

export interface CollectWasteInput {
  items: ActualWasteItemInput[];

  proofImage: string;

  notes?: string;
}

// =====================================
// Confirm Final Fee Input
// =====================================

export type ConfirmFinalFeeInput =
  Record<string, never>;

// =====================================
// Collection Request List Response
// =====================================

export type CollectionRequestListResponse =
  PaginatedApiSuccess<CollectionRequest>;

// =====================================
// Collection Request Detail Response
// =====================================

export type CollectionRequestDetailResponse =
  ApiSuccess<CollectionRequest>;

// =====================================
// Create Collection Request Response
// =====================================

export type CreateCollectionRequestResponse =
  ApiSuccess<CollectionRequest>;

// =====================================
// Collection Request Mutation Response
// =====================================

export type CollectionRequestMutationResponse =
  ApiSuccess<CollectionRequest>;
