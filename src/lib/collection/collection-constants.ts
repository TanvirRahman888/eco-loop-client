import type {
  PickupTimeSlot,
} from "@/types/collection-request";


import type {
  RequestStatus,
  PaymentStatus,
  ProcessingStatus,
} from "@/types/status";


// =====================================
// Collection Validation Limits
// =====================================

export const COLLECTION_LIMITS = Object.freeze({
  minItems: 1,

  maxItems: 50,

  minEstimatedWeight: 0.01,

  maxWeightPerItem: 10000,

  weightDecimalPlaces: 2,

  maxDescriptionLength: 1000,

  maxImageUrlLength: 2048,

  maxAddressLength: 500,

  maxInstructionsLength: 1000,

  maxAdvanceBookingDays: 90,
});

// =====================================
// Collection Configuration
// =====================================

export const COLLECTION_TIME_ZONE =
  "Asia/Dhaka";

export const COLLECTION_CURRENCY =
  "BDT";

export const COLLECTION_WEIGHT_UNIT =
  "kg";

// =====================================
// Bangladesh Mobile Number
// =====================================

export const BANGLADESH_PHONE_PATTERN =
  /^(?:\+880|880|0)1[3-9]\d{8}$/;

// =====================================
// Pickup Time Slots
// =====================================

export const PICKUP_TIME_SLOTS:
  readonly {
    value: PickupTimeSlot;
    label: string;
  }[] = [
    {
      value: "08:00-10:00",

      label: "8:00 AM – 10:00 AM",
    },
    {
      value: "10:00-12:00",

      label: "10:00 AM – 12:00 PM",
    },
    {
      value: "12:00-14:00",

      label: "12:00 PM – 2:00 PM",
    },
    {
      value: "14:00-16:00",

      label: "2:00 PM – 4:00 PM",
    },
    {
      value: "16:00-18:00",

      label: "4:00 PM – 6:00 PM",
    },
  ];

  // =====================================
// Collection Request Status Options
// =====================================

export const REQUEST_STATUS_OPTIONS:
  readonly {
    value: RequestStatus;
    label: string;
  }[] = [
    {
      value: "REQUESTED",
      label: "Requested",
    },
    {
      value: "APPROVED",
      label: "Approved",
    },
    {
      value: "SCHEDULED",
      label: "Scheduled",
    },
    {
      value: "COLLECTED",
      label: "Collected",
    },
    {
      value: "AWAITING_PAYMENT",
      label: "Awaiting Payment",
    },
    {
      value: "PAID",
      label: "Paid",
    },
    {
      value: "COMPLETED",
      label: "Completed",
    },
    {
      value: "REJECTED",
      label: "Rejected",
    },
    {
      value: "CANCELLED",
      label: "Cancelled",
    },
  ];

// =====================================
// Payment Status Options
// =====================================

export const PAYMENT_STATUS_OPTIONS:
  readonly {
    value: PaymentStatus;
    label: string;
  }[] = [
    {
      value: "UNPAID",
      label: "Unpaid",
    },
    {
      value: "PENDING",
      label: "Pending",
    },
    {
      value: "PAID",
      label: "Paid",
    },
    {
      value: "FAILED",
      label: "Failed",
    },
  ];

// =====================================
// Recycling Status Options
// =====================================

export const PROCESSING_STATUS_OPTIONS:
  readonly {
    value: ProcessingStatus;
    label: string;
  }[] = [
    {
      value: "PENDING",
      label: "Pending",
    },
    {
      value: "PROCESSED",
      label: "Processed",
    },
  ];