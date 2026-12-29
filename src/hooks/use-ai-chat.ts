
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  aiService,
} from "@/services/ai.service";

import {
  buildAIHistory,
  createAIMessage,
  validateAIMessage,
} from "@/lib/ai/ai-conversation";

import {
  isApiError,
  isAbortedError,
} from "@/lib/api/errors";

import {
  getApiErrorMessage,
} from "@/lib/api/error-message";

import type {
  AIChatMessage,
} from "@/types/ai";

// =====================================
// Chat Error Information
// =====================================

export interface AIChatError {
  message: string;

  retryAfter?: number;
}

// =====================================
// AI Chat Hook
// =====================================

export function useAIChat() {
  const [messages, setMessages] =
    useState<AIChatMessage[]>([]);

  const [isPending, setIsPending] =
    useState(false);

  const [error, setError] =
    useState<AIChatError | null>(null);

  const [failedMessage, setFailedMessage] =
    useState<string | null>(null);

  const messagesRef =
    useRef<AIChatMessage[]>([]);

  const requestRef =
    useRef<AbortController | null>(null);

  // ===================================
  // Synchronize Conversation State
  // ===================================

  const updateMessages = useCallback(
    (nextMessages: AIChatMessage[]) => {
      messagesRef.current =
        nextMessages;

      setMessages(nextMessages);
    },
    [],
  );

  // ===================================
  // Send AI Message
  // ===================================

  const sendMessage = useCallback(
    async (value: string): Promise<boolean> => {
      if (requestRef.current) {
        return false;
      }

      let message: string;

      try {
        message =
          validateAIMessage(value);

      } catch (validationError) {
        setFailedMessage(null);

        setError({
          message:
            validationError instanceof Error
              ? validationError.message
              : "Please enter a valid message.",
        });

        return false;
      }

      const previousMessages =
        messagesRef.current;

      const history = buildAIHistory(
        previousMessages,
        message,
      );

      const userMessage =
        createAIMessage(
          "user",
          message,
        );

      const controller =
        new AbortController();

      requestRef.current =
        controller;

      setFailedMessage(null);

      setError(null);

      setIsPending(true);

      updateMessages([
        ...previousMessages,
        userMessage,
      ]);

      try {
        const result =
          await aiService.chat(
            {
              message,

              history,
            },
            controller.signal,
          );

        // Ignore cancelled or outdated requests.

        if (
          controller.signal.aborted ||
          requestRef.current !== controller
        ) {
          return false;
        }

        if (
          result.message?.role !== "assistant" ||
          typeof result.message.content !== "string" ||
          !result.message.content.trim()
        ) {
          throw new Error(
            "Invalid assistant response.",
          );
        }

        const assistantMessage =
          createAIMessage(
            "assistant",

            result.message.content,

            result.createdAt,
          );

        updateMessages([
          ...messagesRef.current,
          assistantMessage,
        ]);

        return true;

      } catch (requestError) {
        if (
          controller.signal.aborted ||
          requestRef.current !== controller
        ) {
          return false;
        }

        // Remove incomplete conversation turn.

        updateMessages(
          previousMessages,
        );

        if (isAbortedError(requestError)) {
          return false;
        }

        setFailedMessage(message);

        const retryAfter =
          isApiError(requestError)
            ? requestError.retryAfter
            : undefined;

        setError({
          message: getApiErrorMessage(
            requestError,
            "Unable to get an AI response. Please try again.",
          ),

          retryAfter,
        });

        return false;

      } finally {
        if (
          requestRef.current === controller
        ) {
          requestRef.current = null;

          setIsPending(false);
        }
      }
    },
    [updateMessages],
  );

  // ===================================
  // Retry Failed Message
  // ===================================

  const retryLastMessage = useCallback(
    async (): Promise<boolean> => {
      if (
        !failedMessage ||
        requestRef.current
      ) {
        return false;
      }

      return sendMessage(
        failedMessage,
      );
    },
    [
      failedMessage,
      sendMessage,
    ],
  );

  // ===================================
  // Cancel Active Request
  // ===================================

  const cancelRequest = useCallback(() => {
    const controller =
      requestRef.current;

    if (!controller) {
      return;
    }

    requestRef.current = null;

    controller.abort();

    const currentMessages =
      messagesRef.current;

    const lastMessage =
      currentMessages[
        currentMessages.length - 1
      ];

    if (lastMessage?.role === "user") {
      updateMessages(
        currentMessages.slice(0, -1),
      );
    }

    setIsPending(false);

  }, [updateMessages]);

  // ===================================
  // Clear Conversation
  // ===================================

  const clearConversation = useCallback(() => {
    cancelRequest();

    setFailedMessage(null);

    updateMessages([]);

    setError(null);

  }, [
    cancelRequest,
    updateMessages,
  ]);

  // ===================================
  // Clear Error
  // ===================================

  const clearError = useCallback(() => {
    setFailedMessage(null);

    setError(null);
  }, []);

  // ===================================
  // Cancel Request On Unmount
  // ===================================

  useEffect(() => {
    return () => {
      const controller =
        requestRef.current;

      requestRef.current =
        null;

      controller?.abort();
    };
  }, []);

  // ===================================
  // Public Chat State
  // ===================================

  return {
    messages,

    isPending,

    error,

    canRetry:
      !isPending &&
      error !== null &&
      failedMessage !== null,

    sendMessage,

    retryLastMessage,

    cancelRequest,

    clearConversation,

    clearError,
  };
}
