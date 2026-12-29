
"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  AlertCircle,
  Bot,
  MessageCircle,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";

import {
  Button,
} from "@/components/ui/button";

import {
  AI_WELCOME_MESSAGE,
} from "@/config/ai";

import {
  useAIChat,
} from "@/hooks/use-ai-chat";

import {
  AIChatMessageBubble,
} from "./ai-chat-message";

import {
  AIChatLoading,
} from "./ai-chat-loading";

import {
  AIChatSuggestions,
} from "./ai-chat-suggestions";

import {
  AIChatInput,
} from "./ai-chat-input";

// =====================================
// EcoLoop AI Chatbot
// =====================================

export function AIChatbot() {
  const [isOpen, setIsOpen] =
    useState(false);

  const [draft, setDraft] =
    useState("");

  const bottomRef =
    useRef<HTMLDivElement>(null);

  const launcherRef =
    useRef<HTMLButtonElement>(null);

  const closeRef =
    useRef<HTMLButtonElement>(null);

  const {
    messages,

    isPending,

    error,

    canRetry,

    sendMessage,

    retryLastMessage,

    cancelRequest,

    clearConversation,

    clearError,
  } = useAIChat();

  // ===================================
  // Scroll to Latest Message
  // ===================================

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({
        behavior: "auto",

        block: "end",
      });
    }
  }, [
    messages,
    isPending,
    error,
    isOpen,
  ]);

  // ===================================
  // Focus Chat Panel
  // ===================================

  useEffect(() => {
    if (isOpen) {
      closeRef.current?.focus();
    }
  }, [isOpen]);

  // ===================================
  // Close Chatbot
  // ===================================

  function handleClose() {
    setIsOpen(false);

    launcherRef.current?.focus();
  }

  // ===================================
  // Send User Message
  // ===================================

  function handleSend(
    value = draft,
  ) {
    if (
      isPending ||
      !value.trim()
    ) {
      return;
    }

    setDraft("");

    void sendMessage(value);
  }

  // ===================================
  // Reset Conversation
  // ===================================

  function handleReset() {
    clearConversation();

    setDraft("");
  }

  return (
    <div
      className="
        fixed bottom-4 right-4
        z-40 sm:bottom-6 sm:right-6
      "
    >
      {/* Chatbot Panel */}

      {isOpen && (
        <section
          role="region"
          aria-labelledby="ecoloop-ai-title"
          id="ecoloop-ai-panel"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              handleClose();
            }
          }}
          className="
            fixed inset-x-3 bottom-20
            flex h-[min(640px,calc(100dvh-7rem))]
            flex-col overflow-hidden
            rounded-2xl border
            bg-background shadow-2xl
            sm:inset-x-auto sm:right-6
            sm:bottom-24 sm:w-100
          "
        >
          {/* Chatbot Header */}

          <header
            className="
              flex shrink-0 items-center
              gap-3 bg-primary
              px-4 py-3
              text-primary-foreground
            "
          >
            <div
              className="
                flex size-10 shrink-0
                items-center justify-center
                rounded-xl bg-white/15
              "
            >
              <Bot
                className="size-6"
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0 flex-1">
              <h2
                id="ecoloop-ai-title"
                className="
                  truncate text-sm font-semibold
                "
              >
                EcoLoop AI Assistant
              </h2>

              <p
                className="
                  truncate text-[11px]
                  opacity-80
                "
              >
                Smart waste & recycling guidance
              </p>
            </div>

            <button
              type="button"
              onClick={handleReset}
              aria-label="Start new conversation"
              title="New conversation"
              className="
                flex size-8 shrink-0
                items-center justify-center
                rounded-lg transition-colors
                hover:bg-white/15
                focus-visible:ring-2
                focus-visible:ring-white
              "
            >
              <RotateCcw
                className="size-4"
                aria-hidden="true"
              />
            </button>

            <button
              ref={closeRef}
              type="button"
              onClick={handleClose}
              aria-label="Close chatbot"
              title="Close chatbot"
              className="
                flex size-8 shrink-0
                items-center justify-center
                rounded-lg transition-colors
                hover:bg-white/15
                focus-visible:ring-2
                focus-visible:ring-white
              "
            >
              <X
                className="size-5"
                aria-hidden="true"
              />
            </button>
          </header>

          {/* Chat Content */}

          <div
            role="log"
            aria-label="Chat conversation"
            aria-live="polite"
            aria-relevant="additions"
            className="
              min-h-0 flex-1
              space-y-4 overflow-y-auto
              overscroll-contain
              bg-muted/15 p-3 sm:p-4
            "
          >
            <div
              className="
                flex items-center
                justify-center gap-1.5
                text-[11px]
                text-muted-foreground
              "
            >
              <Sparkles
                className="size-3.5 text-primary"
                aria-hidden="true"
              />

              EcoLoop AI
            </div>

            {/* Welcome Message */}

            <AIChatMessageBubble
              message={{
                id: "welcome",

                role: "assistant",

                content: AI_WELCOME_MESSAGE,

                createdAt: "",
              }}
            />

            {/* Suggested Questions */}

            {messages.length === 0 &&
              !isPending &&
              !error && (
                <AIChatSuggestions
                  onSelect={handleSend}
                />
              )}

            {/* Conversation Messages */}

            {messages.map((message) => (
              <AIChatMessageBubble
                key={message.id}
                message={message}
              />
            ))}

            {/* Loading Indicator */}

            {isPending && (
              <AIChatLoading />
            )}

            {/* Error State */}

            {error && (
              <div
                role="alert"
                className="
                  space-y-3 rounded-xl
                  border border-destructive/30
                  bg-destructive/5 p-3
                "
              >
                <div
                  className="
                    flex items-start gap-2
                  "
                >
                  <AlertCircle
                    className="
                      mt-0.5 size-4 shrink-0
                      text-destructive
                    "
                    aria-hidden="true"
                  />

                  <div
                    className="
                      space-y-1 text-xs
                    "
                  >
                    <p className="font-medium">
                      Unable to complete request
                    </p>

                    <p
                      className="
                        text-muted-foreground
                      "
                    >
                      {error.message}
                    </p>

                    {error.retryAfter !==
                      undefined &&
                      error.retryAfter > 0 && (
                        <p
                          className="
                            text-muted-foreground
                          "
                        >
                          Please wait approximately{" "}
                          {Math.ceil(
                            error.retryAfter,
                          )}{" "}
                          seconds before retrying.
                        </p>
                      )}
                  </div>
                </div>

                <div className="flex gap-2">
                  {canRetry && (
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={isPending}
                      onClick={() => {
                        void retryLastMessage();
                      }}
                    >
                      Try again
                    </Button>
                  )}

                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={clearError}
                  >
                    Dismiss
                  </Button>
                </div>
              </div>
            )}

            <div
              ref={bottomRef}
              aria-hidden="true"
            />
          </div>

          {/* Chat Input */}

          <AIChatInput
            value={draft}
            isPending={isPending}
            onChange={setDraft}
            onSend={() => handleSend()}
            onCancel={cancelRequest}
          />
        </section>
      )}

      {/* Floating Chatbot Launcher */}

      <button
        ref={launcherRef}
        type="button"
        aria-label={
          isOpen
            ? "Close EcoLoop AI Assistant"
            : "Open EcoLoop AI Assistant"
        }
        aria-expanded={isOpen}
        aria-controls={
          isOpen
            ? "ecoloop-ai-panel"
            : undefined
        }
        onClick={() =>
          setIsOpen((previous) => !previous)
        }
        title={
          isOpen
            ? "Close AI Assistant"
            : "EcoLoop AI Assistant"
        }
        className="
          relative flex size-14
          items-center justify-center
          rounded-full bg-primary
          text-primary-foreground
          shadow-xl transition-transform
          motion-safe:hover:scale-105
          motion-safe:active:scale-95
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-ring
          focus-visible:ring-offset-2
        "
      >
        {isOpen ? (
          <X
            className="size-6"
            aria-hidden="true"
          />
        ) : (
          <>
            <MessageCircle
              className="size-6"
              aria-hidden="true"
            />

            <span
              className="
                absolute -right-0.5
                -top-0.5 flex size-5
                items-center justify-center
                rounded-full border-2
                border-background
                bg-primary
              "
            >
              <Sparkles
                className="size-2.5"
                aria-hidden="true"
              />
            </span>
          </>
        )}
      </button>
    </div>
  );
}
