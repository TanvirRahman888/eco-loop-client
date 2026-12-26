
import { API_ENDPOINTS } from "@/config/api-endpoints";

import { apiRequest } from "@/lib/api/client";

import {
  normalizePaginatedData,
  unwrapData,
} from "@/lib/api/response";

import type {
  ManagedUserListQuery,
  ManagedUserListResponse,
  ManagedUserDetailResponse,
  ActiveOperatorListQuery,
  ActiveOperatorListResponse,
  CreateOperatorInput,
  CreateOperatorResponse,
  UpdateAccountStatusInput,
  UpdateAccountStatusResponse,
} from "@/types/user-management";

// =====================================
// Administrator User Endpoints
// =====================================

const userEndpoints =
  API_ENDPOINTS.admin.users;

// =====================================
// Administrator Operator Endpoints
// =====================================

const operatorEndpoints =
  API_ENDPOINTS.admin.operators;

// =====================================
// Administrator User Management Service
// =====================================

export const adminUserService =
  Object.freeze({
    async list(
      query?: ManagedUserListQuery,
      signal?: AbortSignal
    ) {
      const response = await apiRequest<
        ManagedUserListResponse,
        never,
        ManagedUserListQuery
      >(userEndpoints.list, {
        query,
        signal,
      });

      const data = unwrapData(response);

      return normalizePaginatedData(
        data.users,
        data.pagination
      );
    },

    async detail(
      id: string,
      signal?: AbortSignal
    ) {
      const response =
        await apiRequest<ManagedUserDetailResponse>(
          userEndpoints.detail(id),
          { signal }
        );

      return unwrapData(response);
    },

    async updateStatus(
      id: string,
      input: UpdateAccountStatusInput
    ) {
      const response = await apiRequest<
        UpdateAccountStatusResponse,
        UpdateAccountStatusInput
      >(userEndpoints.updateStatus(id), {
        method: "PATCH",
        body: input,
      });

      return unwrapData(response);
    },
  });

// =====================================
// Administrator Operator Service
// =====================================

export const adminOperatorService =
  Object.freeze({
    async list(
      query?: ActiveOperatorListQuery,
      signal?: AbortSignal
    ) {
      const response = await apiRequest<
        ActiveOperatorListResponse,
        never,
        ActiveOperatorListQuery
      >(operatorEndpoints.list, {
        query,
        signal,
      });

      const data = unwrapData(response);

      return normalizePaginatedData(
        data.users,
        data.pagination
      );
    },

    async create(
      input: CreateOperatorInput
    ) {
      const response = await apiRequest<
        CreateOperatorResponse,
        CreateOperatorInput
      >(operatorEndpoints.create, {
        method: "POST",
        body: input,
        timeoutMs: 30_000,
      });

      return unwrapData(response);
    },
  });
