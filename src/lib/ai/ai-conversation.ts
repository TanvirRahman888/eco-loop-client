
import { AI_CHAT_CONFIG } from "@/config/ai";

import type {
  AIMessage,
  AIChatMessage,
} from "@/types/ai";

// =====================================
// Create Conversation Message
// =====================================

export function createAIMessage(
  role: AIMessage["role"],
  content: string,
  createdAt = new Date().toISOString(),
): AIChatMessage {
  return {
    id: crypto.randomUUID(),

    role,

    content,

    createdAt,
  };
}

// =====================================
// Validate Current User Message
// =====================================

export function validateAIMessage(
  value: string,
): string {
  const message = value.trim();

  if (!message) {
    throw new Error(
      "Please enter a message.",
    );
  }

  if (
    message.length >
    AI_CHAT_CONFIG.maxMessageLength
  ) {
    throw new Error(
      `Your message must not exceed ${AI_CHAT_CONFIG.maxMessageLength} characters.`,
    );
  }

  return message;
}

// =====================================
// Prepare Valid Conversation History
// =====================================

export function buildAIHistory(
  messages: readonly AIChatMessage[],
  currentMessage: string,
): AIMessage[] {
  const pairs: Array<
    [AIMessage, AIMessage]
  > = [];

  // Retain complete conversation pairs.

  for (
    let index = 0;
    index < messages.length - 1;
    index++
  ) {
    const user = messages[index];

    const assistant = messages[index + 1];

    if (
      user.role !== "user" ||
      assistant.role !== "assistant"
    ) {
      continue;
    }

    const userContent = user.content
      .trim()
      .slice(
        0,
        AI_CHAT_CONFIG.maxHistoryMessageLength,
      );

    const assistantContent = assistant.content
      .trim()
      .slice(
        0,
        AI_CHAT_CONFIG.maxHistoryMessageLength,
      );

    if (!userContent || !assistantContent) {
      continue;
    }

    pairs.push([
      {
        role: "user",

        content: userContent,
      },
      {
        role: "assistant",

        content: assistantContent,
      },
    ]);

    index++;
  }

  // Keep the most recent complete pairs.

  const maxPairs = Math.floor(
    AI_CHAT_CONFIG.maxHistoryMessages / 2,
  );

  const recentPairs =
    pairs.slice(-maxPairs);

  const history: AIMessage[] = [];

  let totalLength =
    currentMessage.trim().length;

  for (
    let index = recentPairs.length - 1;
    index >= 0;
    index--
  ) {
    const pair = recentPairs[index];

    const pairLength =
      pair[0].content.length +
      pair[1].content.length;

    if (
      totalLength + pairLength >
      AI_CHAT_CONFIG.maxTotalInputLength
    ) {
      break;
    }

    history.unshift(...pair);

    totalLength += pairLength;
  }

  return history;
}
