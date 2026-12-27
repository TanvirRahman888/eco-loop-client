
import { z } from "zod";

import {
  cancelCollectionRequestSchema,
} from "@/lib/validations/collection-request.validation";

// =====================================
// Operator Identifier Validation
// =====================================

const operatorIdSchema = z
  .string()
  .trim()
  .regex(
    /^[A-Za-z0-9_-]{1,128}$/,
    "Select a valid collection operator."
  );

// =====================================
// Administrator Request Reason
// =====================================

const requestReasonSchema = z
  .string()
  .trim()
  .min(
    1,
    "A reason is required."
  )
  .max(
    1000,
    "The reason cannot exceed 1000 characters."
  );

// =====================================
// Approve Collection Request
// =====================================

export const approveCollectionRequestSchema =
  z
    .object({
      operatorId: operatorIdSchema,
    })
    .strict();

// =====================================
// Reject Collection Request
// =====================================

export const rejectCollectionRequestSchema =
  z
    .object({
      reason: requestReasonSchema,
    })
    .strict();

// =====================================
// Reassign Collection Operator
// =====================================

export const reassignOperatorSchema =
  z
    .object({
      operatorId: operatorIdSchema,

      reason: requestReasonSchema,
    })
    .strict();

// =====================================
// Administrator Request Cancellation
// =====================================

export const adminCancelCollectionRequestSchema =
  cancelCollectionRequestSchema;

// =====================================
// Validated Administrator Input Types
// =====================================

export type ValidatedApproveCollectionRequest =
  z.infer<
    typeof approveCollectionRequestSchema
  >;

export type ValidatedRejectCollectionRequest =
  z.infer<
    typeof rejectCollectionRequestSchema
  >;

export type ValidatedReassignOperator =
  z.infer<
    typeof reassignOperatorSchema
  >;

export type ValidatedAdminCancellation =
  z.infer<
    typeof adminCancelCollectionRequestSchema
  >;
