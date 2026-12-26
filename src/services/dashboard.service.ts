
import { API_ENDPOINTS } from "@/config/api-endpoints";

import type {
  ApiEndpoint,
} from "@/config/api-endpoints";

import { apiRequest } from "@/lib/api/client";

import { unwrapData } from "@/lib/api/response";

import type {
  ApiSuccess,
} from "@/types/api";

import type {
  DashboardQuery,
  CustomerDashboardData,
  OperatorDashboardData,
  AdminDashboardData,
} from "@/types/dashboard";

// =====================================
// Shared Dashboard Request
// =====================================

async function getDashboard<TData>(
  endpoint: ApiEndpoint,
  query?: DashboardQuery,
  signal?: AbortSignal
) {
  const response = await apiRequest<
    ApiSuccess<TData>,
    never,
    DashboardQuery
  >(endpoint, {
    query,
    signal,
  });

  return unwrapData(response);
}

// =====================================
// Dashboard Service
// =====================================

export const dashboardService =
  Object.freeze({
    customer(
      query?: DashboardQuery,
      signal?: AbortSignal
    ) {
      return getDashboard<CustomerDashboardData>(
        API_ENDPOINTS.customer.dashboard,
        query,
        signal
      );
    },

    operator(
      query?: DashboardQuery,
      signal?: AbortSignal
    ) {
      return getDashboard<OperatorDashboardData>(
        API_ENDPOINTS.operator.dashboard,
        query,
        signal
      );
    },

    admin(
      query?: DashboardQuery,
      signal?: AbortSignal
    ) {
      return getDashboard<AdminDashboardData>(
        API_ENDPOINTS.admin.dashboard,
        query,
        signal
      );
    },
  });
