import {
  COLLECTION_LIMITS,
  COLLECTION_TIME_ZONE,
  PICKUP_TIME_SLOTS,
} from "@/lib/collection/collection-constants";

// =====================================
// Date Configuration
// =====================================

const MILLISECONDS_PER_DAY =
  24 * 60 * 60 * 1000;

const dhakaFormatter =
  new Intl.DateTimeFormat("en-GB", {
    timeZone: COLLECTION_TIME_ZONE,

    year: "numeric",

    month: "2-digit",

    day: "2-digit",

    hour: "2-digit",

    minute: "2-digit",

    hourCycle: "h23",
  });

// =====================================
// Bangladesh Local Date And Time
// =====================================

export function getDhakaDateTime(
  now = new Date()
) {
  const parts =
    dhakaFormatter.formatToParts(now);

  function getPart(
    type: Intl.DateTimeFormatPartTypes
  ) {
    return (
      parts.find(
        (part) => part.type === type
      )?.value ?? ""
    );
  }

  return {
    date: `${getPart("year")}-${getPart("month")}-${getPart("day")}`,

    minutes:
      Number(getPart("hour")) * 60 +
      Number(getPart("minute")),
  };
}

// =====================================
// Calendar Date Validation
// =====================================

export function isValidCalendarDate(
  value: string
): boolean {
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(value)
  ) {
    return false;
  }

  const date = new Date(
    `${value}T00:00:00.000Z`
  );

  return (
    Number.isFinite(date.getTime()) &&
    date.toISOString().slice(0, 10) ===
      value
  );
}

// =====================================
// Add Calendar Days
// =====================================

export function addCalendarDays(
  date: string,

  days: number
): string {
  const timestamp = Date.parse(
    `${date}T00:00:00.000Z`
  );

  return new Date(
    timestamp +
      days * MILLISECONDS_PER_DAY
  )
    .toISOString()
    .slice(0, 10);
}

// =====================================
// Pickup Date Range
// =====================================

export function getPickupDateRange(
  now = new Date()
) {
  const today =
    getDhakaDateTime(now).date;

  return {
    min: today,

    max: addCalendarDays(
      today,
      COLLECTION_LIMITS.maxAdvanceBookingDays
    ),
  };
}

// =====================================
// Pickup Date Eligibility
// =====================================

export function getPickupDateError(
  date: string,

  timeSlot: string,

  now = new Date()
): string | null {
  if (!isValidCalendarDate(date)) {
    return "Select a valid pickup date.";
  }

  const localNow =
    getDhakaDateTime(now);

  const range =
    getPickupDateRange(now);

  if (date < range.min) {
    return "Pickup date cannot be in the past.";
  }

  if (date > range.max) {
    return `Pickup cannot be scheduled more than ${COLLECTION_LIMITS.maxAdvanceBookingDays} days in advance.`;
  }

  const isValidSlot =
    PICKUP_TIME_SLOTS.some(
      (slot) =>
        slot.value === timeSlot
    );

  if (!isValidSlot) {
    return "Select a valid pickup time slot.";
  }

  if (date === localNow.date) {
    const startTime =
      timeSlot.split("-")[0] ?? "";

    const [hour, minute] =
      startTime.split(":").map(Number);

    if (
      hour === undefined ||
      minute === undefined
    ) {
      return "Invalid pickup time slot.";
    }

    const startMinutes =
      hour * 60 + minute;

    if (
      startMinutes <= localNow.minutes
    ) {
      return "The selected pickup time slot has already started.";
    }
  }

  return null;
}

// =====================================
// Available Pickup Time Slots
// =====================================

export function getAvailablePickupSlots(
  date: string,

  now = new Date()
) {
  return PICKUP_TIME_SLOTS.filter(
    (slot) =>
      getPickupDateError(
        date,
        slot.value,
        now
      ) === null
  );
}