
import { API_ENDPOINTS } from "@/config/api-endpoints";

import { AI_CHAT_CONFIG } from "@/config/ai";

import { apiRequest } from "@/lib/api/client";

import { unwrapData } from "@/lib/api/response";

import type { ApiSuccess } from "@/types/api";

import type {
  AIChatRequest,
  AIChatResponse,
} from "@/types/ai";

// =====================================
// AI Assistant Service
// =====================================

export const aiService = Object.freeze({
  async chat(
    payload: AIChatRequest,
    signal?: AbortSignal,
  ): Promise<AIChatResponse> {
    const response = await apiRequest<
      ApiSuccess<AIChatResponse>,
      AIChatRequest
    >(
      API_ENDPOINTS.customer.ai.chat,
      {
        method: "POST",

        auth: "required",

        body: payload,

        signal,

        timeoutMs:
          AI_CHAT_CONFIG.requestTimeoutMs,

        cache: "no-store",
      },
    );

    return unwrapData(response);
  },
});
