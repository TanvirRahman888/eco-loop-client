
import type {
  UserRole,
} from "@/types/status";

import type {
  QueryValue,
} from "@/types/api";

// =====================================
// Protected Query Scope
// =====================================

export interface ProtectedQueryScope {
  userId: string;

  role: UserRole;
}

// =====================================
// Query Parameter Normalization
// =====================================

function normalizeQuery<
  TQuery extends {
    [K in keyof TQuery]: QueryValue;
  }
>(
  query?: TQuery
): Record<string, QueryValue> {
  if (!query) {
    return {};
  }

  return Object.fromEntries(
    Object.entries(query)
      .filter(
        ([, value]) =>
          value !== undefined &&
          value !== null &&
          value !== ""
      )
      .sort(([first], [second]) =>
        first < second
          ? -1
          : first > second
            ? 1
            : 0
      )
      .map(([key, value]) => [
        key,

        Array.isArray(value)
          ? [...value]
          : value,
      ])
  ) as Record<string, QueryValue>;
}

// =====================================
// Resource Query Key Factory
// =====================================

function createResourceQueryKeys<
  TRoot extends readonly unknown[]
>(
  root: TRoot
) {
  return Object.freeze({
    all: root,

    lists: () =>
      [...root, "list"] as const,

    list: <
      TQuery extends {
        [K in keyof TQuery]: QueryValue;
      }
    >(
      query?: TQuery
    ) =>
      [
        ...root,
        "list",
        normalizeQuery(query),
      ] as const,

    details: () =>
      [...root, "detail"] as const,

    detail: (id: string) =>
      [
        ...root,
        "detail",
        id,
      ] as const,
  });
}

// =====================================
// Public Query Keys
// =====================================

const PUBLIC_QUERY_KEYS =
  Object.freeze({
    all: ["public"] as const,

    health: () =>
      ["public", "health"] as const,

    wasteCategories:
      createResourceQueryKeys([
        "public",
        "waste-categories",
      ] as const),

    serviceAreas:
      createResourceQueryKeys([
        "public",
        "service-areas",
      ] as const),
  });

// =====================================
// Protected Query Root
// =====================================

function protectedRoot(
  scope: ProtectedQueryScope
) {
  return [
    "protected",
    scope.userId,
    scope.role,
  ] as const;
}

// =====================================
// Protected Query Key Factory
// =====================================

function createProtectedQueryKeys(
  scope: ProtectedQueryScope
) {
  const root = protectedRoot(scope);

  const notificationRoot = [
    ...root,
    "notifications",
  ] as const;

  const dashboardRoot = [
    ...root,
    "dashboard",
  ] as const;

  const operatorRoot = [
    ...root,
    "operators",
  ] as const;

  return Object.freeze({
    all: root,

    // ===============================
    // Authentication
    // ===============================

    currentUser: () =>
      [...root, "current-user"] as const,

    // ===============================
    // Dashboard
    // ===============================

    dashboard: Object.freeze({
      all: dashboardRoot,

      summary: (recentLimit = 5) =>
        [
          ...dashboardRoot,
          "summary",
          { recentLimit },
        ] as const,
    }),

    // ===============================
    // Notifications
    // ===============================

    notifications: Object.freeze({
      ...createResourceQueryKeys(
        notificationRoot
      ),

      unreadCount: () =>
        [
          ...notificationRoot,
          "unread-count",
        ] as const,
    }),

    // ===============================
    // Collection Requests
    // ===============================

    requests: createResourceQueryKeys([
      ...root,
      "collection-requests",
    ] as const),

    // ===============================
    // Payments
    // ===============================

    payments: createResourceQueryKeys([
      ...root,
      "payments",
    ] as const),

    // ===============================
    // Recycling Centers
    // ===============================

    recyclingCenters:
      createResourceQueryKeys([
        ...root,
        "recycling-centers",
      ] as const),

    // ===============================
    // Administrator Resources
    // ===============================

    wasteCategories:
      createResourceQueryKeys([
        ...root,
        "waste-categories",
      ] as const),

    serviceAreas:
      createResourceQueryKeys([
        ...root,
        "service-areas",
      ] as const),

    // ===============================
    // User Management
    // ===============================

    users: createResourceQueryKeys([
      ...root,
      "users",
    ] as const),

    // ===============================
    // Operator Management
    // ===============================

    operators: Object.freeze({
      all: operatorRoot,

      lists: () =>
        [
          ...operatorRoot,
          "list",
        ] as const,

      list: <
        TQuery extends {
          [K in keyof TQuery]: QueryValue;
        }
      >(
        query?: TQuery
      ) =>
        [
          ...operatorRoot,
          "list",
          normalizeQuery(query),
        ] as const,
    }),
  });
}

// =====================================
// Centralized Query Key Registry
// =====================================

export const QUERY_KEYS = Object.freeze({
  public: PUBLIC_QUERY_KEYS,

  protected: Object.freeze({
    all: ["protected"] as const,

    user: (userId: string) =>
      ["protected", userId] as const,

    scope: protectedRoot,

    forScope: createProtectedQueryKeys,
  }),
});
