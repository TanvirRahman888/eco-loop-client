
import type {
  PendingPaymentReference,
} from "@/types/payment";

import {
  isValidCustomerPaymentId,
} from "@/lib/payments/customer-payment-management";

// =====================================
// Pending Payment Storage Configuration
// =====================================

export const PENDING_PAYMENT_STORAGE_KEY =
  "ecoloop:pending-payment:v1";

export const PENDING_PAYMENT_REFERENCE_MAX_AGE =
  24 * 60 * 60 * 1000;

// =====================================
// Validate Pending Payment Reference
// =====================================

export function isValidPendingPaymentReference(
  value: unknown
): value is PendingPaymentReference {
  if (
    typeof value !== "object" ||
    value === null ||
    Array.isArray(value)
  ) {
    return false;
  }

  const reference =
    value as Partial<PendingPaymentReference>;

  return (
    isValidCustomerPaymentId(
      reference.paymentId
    ) &&
    isValidCustomerPaymentId(
      reference.requestId
    ) &&
    typeof reference.userId === "string" &&
    reference.userId.trim().length > 0 &&
    reference.userId.length <= 255 &&
    typeof reference.initiatedAt === "number" &&
    Number.isSafeInteger(
      reference.initiatedAt
    ) &&
    reference.initiatedAt > 0
  );
}

// =====================================
// Check Reference Expiration
// =====================================

export function isPendingPaymentReferenceExpired(
  reference: PendingPaymentReference,
  now: number = Date.now()
): boolean {
  const age =
    now - reference.initiatedAt;

  return (
    !Number.isFinite(age) ||
    age < 0 ||
    age >=
      PENDING_PAYMENT_REFERENCE_MAX_AGE
  );
}

// =====================================
// Safely Access Session Storage
// =====================================

function getPaymentSessionStorage():
  Storage | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

// =====================================
// Read Stored Payment Reference
// =====================================

function readStoredReference():
  PendingPaymentReference | null {
  const storage =
    getPaymentSessionStorage();

  if (!storage) {
    return null;
  }

  try {
    const raw =
      storage.getItem(
        PENDING_PAYMENT_STORAGE_KEY
      );

    if (!raw) {
      return null;
    }

    if (raw.length > 2048) {
      storage.removeItem(
        PENDING_PAYMENT_STORAGE_KEY
      );

      return null;
    }

    const parsed: unknown =
      JSON.parse(raw);

    if (
      !isValidPendingPaymentReference(parsed) ||
      isPendingPaymentReferenceExpired(parsed)
    ) {
      storage.removeItem(
        PENDING_PAYMENT_STORAGE_KEY
      );

      return null;
    }

    return {
      paymentId:
        parsed.paymentId.toLowerCase(),

      requestId:
        parsed.requestId.toLowerCase(),

      userId:
        parsed.userId,

      initiatedAt:
        parsed.initiatedAt,
    };
  } catch {
    return null;
  }
}

// =====================================
// Save Pending Payment Reference
// =====================================

export function savePendingPaymentReference(
  reference: PendingPaymentReference
): boolean {
  if (
    !isValidPendingPaymentReference(reference) ||
    isPendingPaymentReferenceExpired(reference)
  ) {
    return false;
  }

  const storage =
    getPaymentSessionStorage();

  if (!storage) {
    return false;
  }

  const normalizedReference:
    PendingPaymentReference = {
      paymentId:
        reference.paymentId.toLowerCase(),

      requestId:
        reference.requestId.toLowerCase(),

      userId:
        reference.userId,

      initiatedAt:
        reference.initiatedAt,
    };

  try {
    storage.setItem(
      PENDING_PAYMENT_STORAGE_KEY,

      JSON.stringify(
        normalizedReference
      )
    );

    const saved =
      readStoredReference();

    return Boolean(
      saved &&
      saved.paymentId ===
        normalizedReference.paymentId &&
      saved.requestId ===
        normalizedReference.requestId &&
      saved.userId ===
        normalizedReference.userId &&
      saved.initiatedAt ===
        normalizedReference.initiatedAt
    );
  } catch {
    return false;
  }
}

// =====================================
// Read Authenticated User Reference
// =====================================

export function getPendingPaymentReference(
  userId: string
): PendingPaymentReference | null {
  if (
    typeof userId !== "string" ||
    !userId.trim()
  ) {
    return null;
  }

  const reference =
    readStoredReference();

  if (
    !reference ||
    reference.userId !== userId
  ) {
    return null;
  }

  return reference;
}

// =====================================
// Check Associated Collection Request
// =====================================

export function getPendingPaymentReferenceForRequest(
  userId: string,

  requestId: string
): PendingPaymentReference | null {
  if (
    !isValidCustomerPaymentId(requestId)
  ) {
    return null;
  }

  const reference =
    getPendingPaymentReference(userId);

  if (
    !reference ||
    reference.requestId !==
      requestId.toLowerCase()
  ) {
    return null;
  }

  return reference;
}

// =====================================
// Clear Authenticated Payment Reference
// =====================================

export function clearPendingPaymentReference(
  userId: string,

  paymentId?: string
): boolean {
  const reference =
    getPendingPaymentReference(userId);

  if (!reference) {
    return false;
  }

  if (
    paymentId !== undefined &&
    (
      !isValidCustomerPaymentId(paymentId) ||
      reference.paymentId !==
        paymentId.toLowerCase()
    )
  ) {
    return false;
  }

  const storage =
    getPaymentSessionStorage();

  if (!storage) {
    return false;
  }

  try {
    storage.removeItem(
      PENDING_PAYMENT_STORAGE_KEY
    );

    return true;
  } catch {
    return false;
  }
}
