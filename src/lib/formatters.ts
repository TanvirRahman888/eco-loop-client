import { BRAND } from "@/config/brand";

// =====================================
// Number Formatter
// =====================================

const numberFormatter =
  new Intl.NumberFormat(BRAND.locale, {
    maximumFractionDigits: 2,
  });

// =====================================
// Currency Formatter
// =====================================

const currencyFormatter =
  new Intl.NumberFormat(BRAND.locale, {
    style: "currency",

    currency: BRAND.currency,

    minimumFractionDigits: 2,

    maximumFractionDigits: 2,
  });

// =====================================
// Date Formatter
// =====================================

const dateFormatter =
  new Intl.DateTimeFormat(BRAND.locale, {
    day: "numeric",

    month: "short",

    year: "numeric",

    timeZone: "Asia/Dhaka",
  });

// =====================================
// Date And Time Formatter
// =====================================

const dateTimeFormatter =
  new Intl.DateTimeFormat(BRAND.locale, {
    day: "numeric",

    month: "short",

    year: "numeric",

    hour: "numeric",

    minute: "2-digit",

    hour12: true,

    timeZone: "Asia/Dhaka",
  });

// =====================================
// Validate Numeric Value
// =====================================

function isValidNumber(
  value: unknown
): value is number {
  return (
    typeof value === "number" &&
    Number.isFinite(value)
  );
}

// =====================================
// Format Number
// =====================================

export function formatNumber(
  value: number | null | undefined
): string {
  if (!isValidNumber(value)) {
    return "—";
  }

  return numberFormatter.format(value);
}

// =====================================
// Format Currency
// =====================================

export function formatCurrency(
  value: number | null | undefined
): string {
  if (!isValidNumber(value)) {
    return "—";
  }

  return currencyFormatter.format(value);
}

// =====================================
// Format Weight
// =====================================

export function formatWeight(
  value: number | null | undefined
): string {
  if (
    !isValidNumber(value) ||
    value < 0
  ) {
    return "—";
  }

  return `${numberFormatter.format(value)} kg`;
}

// =====================================
// Format Percentage
// =====================================

export function formatPercentage(
  value: number | null | undefined
): string {
  if (!isValidNumber(value)) {
    return "—";
  }

  return `${numberFormatter.format(value)}%`;
}

// =====================================
// Parse Date
// =====================================

function parseDate(
  value: string | Date | null | undefined
): Date | null {
  if (!value) {
    return null;
  }

  const date =
    value instanceof Date
      ? value
      : new Date(value);

  return Number.isFinite(date.getTime())
    ? date
    : null;
}

// =====================================
// Format Date
// =====================================

export function formatDate(
  value: string | Date | null | undefined
): string {
  const date = parseDate(value);

  return date
    ? dateFormatter.format(date)
    : "—";
}

// =====================================
// Format Date And Time
// =====================================

export function formatDateTime(
  value: string | Date | null | undefined
): string {
  const date = parseDate(value);

  return date
    ? dateTimeFormatter.format(date)
    : "—";
}