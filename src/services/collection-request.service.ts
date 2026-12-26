
import { API_ENDPOINTS } from "@/config/api-endpoints";

import type { ApiEndpoint } from "@/config/api-endpoints";

import { apiRequest } from "@/lib/api/client";

import {
  normalizePaginatedResponse,
  unwrapData,
} from "@/lib/api/response";

import type {
  CollectionRequestListQuery,
  CollectionRequestListResponse,
  CollectionRequestDetailResponse,
  CollectionRequestMutationResponse,
  CreateCollectionRequestResponse,
  CustomerCollectionRequestQuery,
  OperatorCollectionRequestQuery,
  AdminCollectionRequestQuery,
  CreateCollectionRequestInput,
  CancelCollectionRequestInput,
  ApproveCollectionRequestInput,
  RejectCollectionRequestInput,
  ReassignOperatorInput,
  ScheduleCollectionRequestInput,
  CollectWasteInput,
  ConfirmFinalFeeInput,
} from "@/types/collection-request";

import type {
  ProcessRecyclingInput,
  CompleteCollectionRequestInput,
} from "@/types/recycling";

import type { QueryValue } from "@/types/api";

// =====================================
// Shared Collection Request Utilities
// =====================================


async function listRequests<
  TQuery extends CollectionRequestListQuery & {
    [K in keyof TQuery]: QueryValue;
  }
>(
  endpoint: ApiEndpoint,
  query?: TQuery,
  signal?: AbortSignal
) {
  const response = await apiRequest<
    CollectionRequestListResponse,
    never,
    TQuery
  >(endpoint, {
    query,
    signal,
  });

  return normalizePaginatedResponse(response);
}

async function getRequest(
  endpoint: ApiEndpoint,
  signal?: AbortSignal
) {
  const response =
    await apiRequest<CollectionRequestDetailResponse>(
      endpoint,
      { signal }
    );

  return unwrapData(response);
}

async function mutateRequest<TInput>(
  endpoint: ApiEndpoint,
  input: TInput
) {
  const response = await apiRequest<
    CollectionRequestMutationResponse,
    TInput
  >(endpoint, {
    method: "PATCH",
    body: input,
  });

  return unwrapData(response);
}

// =====================================
// Customer Collection Request Endpoints
// =====================================

const customerEndpoints =
  API_ENDPOINTS.customer.requests;

// =====================================
// Customer Collection Request Service
// =====================================

export const customerCollectionRequestService =
  Object.freeze({
    list(
      query?: CustomerCollectionRequestQuery,
      signal?: AbortSignal
    ) {
      return listRequests(
        customerEndpoints.list,
        query,
        signal
      );
    },

    detail(
      id: string,
      signal?: AbortSignal
    ) {
      return getRequest(
        customerEndpoints.detail(id),
        signal
      );
    },

    async create(
      input: CreateCollectionRequestInput
    ) {
      const response = await apiRequest<
        CreateCollectionRequestResponse,
        CreateCollectionRequestInput
      >(customerEndpoints.create, {
        method: "POST",
        body: input,
      });

      return unwrapData(response);
    },

    cancel(
      id: string,
      input: CancelCollectionRequestInput
    ) {
      return mutateRequest(
        customerEndpoints.cancel(id),
        input
      );
    },
  });

// =====================================
// Administrator Collection Request Endpoints
// =====================================

const adminEndpoints =
  API_ENDPOINTS.admin.requests;

// =====================================
// Administrator Collection Request Service
// =====================================

export const adminCollectionRequestService =
  Object.freeze({
    list(
      query?: AdminCollectionRequestQuery,
      signal?: AbortSignal
    ) {
      return listRequests(
        adminEndpoints.list,
        query,
        signal
      );
    },

    detail(
      id: string,
      signal?: AbortSignal
    ) {
      return getRequest(
        adminEndpoints.detail(id),
        signal
      );
    },

    approve(
      id: string,
      input: ApproveCollectionRequestInput
    ) {
      return mutateRequest(
        adminEndpoints.approve(id),
        input
      );
    },

    reject(
      id: string,
      input: RejectCollectionRequestInput
    ) {
      return mutateRequest(
        adminEndpoints.reject(id),
        input
      );
    },

    reassign(
      id: string,
      input: ReassignOperatorInput
    ) {
      return mutateRequest(
        adminEndpoints.reassign(id),
        input
      );
    },

    cancel(
      id: string,
      input: CancelCollectionRequestInput
    ) {
      return mutateRequest(
        adminEndpoints.cancel(id),
        input
      );
    },
  });

// =====================================
// Operator Collection Request Endpoints
// =====================================

const operatorEndpoints =
  API_ENDPOINTS.operator.requests;

// =====================================
// Operator Collection Request Service
// =====================================

export const operatorCollectionRequestService =
  Object.freeze({
    list(
      query?: OperatorCollectionRequestQuery,
      signal?: AbortSignal
    ) {
      return listRequests(
        operatorEndpoints.list,
        query,
        signal
      );
    },

    detail(
      id: string,
      signal?: AbortSignal
    ) {
      return getRequest(
        operatorEndpoints.detail(id),
        signal
      );
    },

    schedule(
      id: string,
      input: ScheduleCollectionRequestInput
    ) {
      return mutateRequest(
        operatorEndpoints.schedule(id),
        input
      );
    },

    collect(
      id: string,
      input: CollectWasteInput
    ) {
      return mutateRequest(
        operatorEndpoints.collect(id),
        input
      );
    },

    confirmFee(
      id: string,
      input: ConfirmFinalFeeInput = {}
    ) {
      return mutateRequest(
        operatorEndpoints.confirmFee(id),
        input
      );
    },

    processRecycling(
      id: string,
      input: ProcessRecyclingInput
    ) {
      return mutateRequest(
        operatorEndpoints.processRecycling(id),
        input
      );
    },

    complete(
      id: string,
      input: CompleteCollectionRequestInput = {}
    ) {
      return mutateRequest(
        operatorEndpoints.complete(id),
        input
      );
    },
  });
