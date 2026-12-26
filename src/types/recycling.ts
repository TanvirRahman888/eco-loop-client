
// =====================================
// Imports
// =====================================

import type {
  ApiSuccess,
} from "@/types/api";

import type {
  CollectionRequest,
} from "@/types/collection-request";

// =====================================
// Process Recycling Item Input
// =====================================

export interface ProcessRecyclingItemInput {
  itemId: string;

  recyclableWeight: number;

  nonRecyclableWeight: number;

  recyclingCenterId?: string | null;

  notes?: string;
}

// =====================================
// Process Recycling Input
// =====================================

export interface ProcessRecyclingInput {
  items: ProcessRecyclingItemInput[];
}

// =====================================
// Recycling Center Snapshot
// =====================================

export interface RecyclingCenterSnapshot {
  _id: string;

  name: string;

  acceptedCategories: string[];

  isActive: boolean;
}

// =====================================
// Complete Collection Request Input
// =====================================

export interface CompleteCollectionRequestInput {
  notes?: string;
}

// =====================================
// Process Recycling Response
// =====================================

export type ProcessRecyclingResponse =
  ApiSuccess<CollectionRequest>;

// =====================================
// Complete Collection Request Response
// =====================================

export type CompleteCollectionRequestResponse =
  ApiSuccess<CollectionRequest>;
