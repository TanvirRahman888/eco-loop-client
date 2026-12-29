
export type AIMessageRole =
  | "user"
  | "assistant";

// =====================================
// Conversation Message
// =====================================

export interface AIMessage {
  role: AIMessageRole;

  content: string;
}

// =====================================
// AI Chat Request
// =====================================

export interface AIChatRequest {
  message: string;

  history: AIMessage[];
}

// =====================================
// AI Usage Metadata
// =====================================

export interface AIUsageMetadata {
  inputTokens: number;

  outputTokens: number;

  totalTokens: number;
}

// =====================================
// AI Chat Response
// =====================================

export interface AIChatResponse {
  message: {
    role: "assistant";

    content: string;
  };

  model: string;

  usage: AIUsageMetadata | null;

  createdAt: string;
}

// =====================================
// Frontend Conversation Message
// =====================================

export interface AIChatMessage
  extends AIMessage {
  id: string;

  createdAt: string;
}
