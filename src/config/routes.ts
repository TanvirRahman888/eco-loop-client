import type { UserRole } from "@/types/status";

// =====================================
// Public Application Routes
// =====================================

const PUBLIC_ROUTES = Object.freeze({
  home: "/",

  about: "/about",

  services: "/services",

  contact: "/contact",

  wasteCategories: "/waste-categories",

  serviceAreas: "/service-areas",
} as const);

// =====================================
// Authentication Routes
// =====================================

const AUTH_ROUTES = Object.freeze({
  login: "/login",

  register: "/register",
} as const);

// =====================================
// Customer Routes
// =====================================

const CUSTOMER_ROUTES = Object.freeze({
  dashboard: "/dashboard",

  requests: "/dashboard/requests",

  createRequest: "/dashboard/requests/create",

  payments: "/dashboard/payments",

  notifications: "/dashboard/notifications",

  profile: "/dashboard/profile",

  requestDetail: (id: string) =>
    `/dashboard/requests/${encodeURIComponent(id)}`,
} as const);

// =====================================
// Operator Routes
// =====================================

const OPERATOR_ROUTES = Object.freeze({
  dashboard: "/operator/dashboard",

  requests: "/operator/requests",

  recyclingCenters: "/operator/recycling-centers",

  notifications: "/operator/notifications",

  profile: "/operator/profile",

  requestDetail: (id: string) =>
    `/operator/requests/${encodeURIComponent(id)}`,
} as const);

// =====================================
// Administrator Routes
// =====================================

const ADMIN_ROUTES = Object.freeze({
  dashboard: "/admin/dashboard",

  users: "/admin/users",

  operators: "/admin/operators",

  wasteCategories: "/admin/waste-categories",

  serviceAreas: "/admin/service-areas",

  recyclingCenters: "/admin/recycling-centers",

  requests: "/admin/requests",

  payments: "/admin/payments",

  notifications: "/admin/notifications",

  profile: "/admin/profile",

  requestDetail: (id: string) =>
    `/admin/requests/${encodeURIComponent(id)}`,
} as const);

// =====================================
// Payment Routes
// =====================================

const PAYMENT_ROUTES = Object.freeze({
  result: "/payment/result",
} as const);

// =====================================
// Centralized Application Routes
// =====================================

export const ROUTES = Object.freeze({
  public: PUBLIC_ROUTES,

  auth: AUTH_ROUTES,

  customer: CUSTOMER_ROUTES,

  operator: OPERATOR_ROUTES,

  admin: ADMIN_ROUTES,

  payment: PAYMENT_ROUTES,
});

// =====================================
// Role-Based Dashboard Routes
// =====================================

export function getDashboardRoute(
  role: UserRole
): string {
  switch (role) {
    case "admin":
      return ROUTES.admin.dashboard;

    case "operator":
      return ROUTES.operator.dashboard;

    case "customer":
      return ROUTES.customer.dashboard;
  }
}

// =====================================
// Protected Route Role
// =====================================

export function getProtectedRouteRole(
  pathname: string
): UserRole | null {
  if (
    pathname === "/admin" ||
    pathname.startsWith("/admin/")
  ) {
    return "admin";
  }

  if (
    pathname === "/operator" ||
    pathname.startsWith("/operator/")
  ) {
    return "operator";
  }

  if (
    pathname === "/dashboard" ||
    pathname.startsWith("/dashboard/")
  ) {
    return "customer";
  }

  return null;
}

// =====================================
// Safe Authentication Redirect
// =====================================

export function getSafeRedirect(
  destination: string | null | undefined,
  role: UserRole
): string {
  const fallback = getDashboardRoute(role);

  if (
    !destination ||
    !destination.startsWith("/") ||
    destination.startsWith("//") ||
    destination.includes("\\") ||
    /[\u0000-\u0020\u007f]/.test(destination)
  ) {
    return fallback;
  }

  try {
    const origin = "https://ecoloop.invalid";

    const url = new URL(destination, origin);

    if (
      url.origin !== origin ||
      /%2f|%5c|%2e/i.test(url.pathname)
    ) {
      return fallback;
    }

    const requiredRole =
      getProtectedRouteRole(url.pathname);

    if (requiredRole === role) {
      return `${url.pathname}${url.search}${url.hash}`;
    }

    if (
      role === "customer" &&
      url.pathname === ROUTES.payment.result
    ) {
      return `${url.pathname}${url.search}`;
    }

    return fallback;
  } catch {
    return fallback;
  }
}
