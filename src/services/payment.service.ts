
import { API_ENDPOINTS } from "@/config/api-endpoints";

import { apiRequest } from "@/lib/api/client";

import {
  normalizePaginatedResponse,
  unwrapData,
} from "@/lib/api/response";

import type {
  InitiatePaymentInput,
  InitiatePaymentResponse,
  CustomerPaymentListQuery,
  CustomerPaymentListResponse,
  CustomerPaymentDetailResponse,
  AdminPaymentListQuery,
  AdminPaymentListResponse,
  AdminPaymentDetailResponse,
} from "@/types/payment";

// =====================================
// Customer Payment Service
// =====================================

export const customerPaymentService =
  Object.freeze({
    async list(
      query?: CustomerPaymentListQuery,
      signal?: AbortSignal
    ) {
      const response = await apiRequest<
        CustomerPaymentListResponse,
        never,
        CustomerPaymentListQuery
      >(API_ENDPOINTS.customer.payments.list, {
        query,
        signal,
      });

      return normalizePaginatedResponse(response);
    },

    async detail(
      id: string,
      signal?: AbortSignal
    ) {
      const response =
        await apiRequest<CustomerPaymentDetailResponse>(
          API_ENDPOINTS.customer.payments.detail(id),
          { signal }
        );

      return unwrapData(response);
    },

    async initiate(
      input: InitiatePaymentInput
    ) {
      const response = await apiRequest<
        InitiatePaymentResponse,
        InitiatePaymentInput
      >(API_ENDPOINTS.customer.payments.initiate, {
        method: "POST",
        body: input,
        timeoutMs: 30_000,
      });

      return unwrapData(response);
    },
  });

// =====================================
// Administrator Payment Service
// =====================================

export const adminPaymentService =
  Object.freeze({
    async list(
      query?: AdminPaymentListQuery,
      signal?: AbortSignal
    ) {
      const response = await apiRequest<
        AdminPaymentListResponse,
        never,
        AdminPaymentListQuery
      >(API_ENDPOINTS.admin.payments.list, {
        query,
        signal,
      });

      return normalizePaginatedResponse(response);
    },

    async detail(
      id: string,
      signal?: AbortSignal
    ) {
      const response =
        await apiRequest<AdminPaymentDetailResponse>(
          API_ENDPOINTS.admin.payments.detail(id),
          { signal }
        );

      return unwrapData(response);
    },
  });
