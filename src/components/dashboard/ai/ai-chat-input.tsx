
"use client";

import type {
  FormEvent,
  KeyboardEvent,
} from "react";

import {
  Send,
  Square,
} from "lucide-react";

import {
  Button,
} from "@/components/ui/button";

import {
  Textarea,
} from "@/components/ui/textarea";

import {
  AI_CHAT_CONFIG,
  AI_DISCLAIMER,
} from "@/config/ai";

// =====================================
// Chat Input Properties
// =====================================

interface AIChatInputProps {
  value: string;

  isPending: boolean;

  onChange: (value: string) => void;

  onSend: () => void;

  onCancel: () => void;
}

// =====================================
// Chat Input Component
// =====================================

export function AIChatInput({
  value,
  isPending,
  onChange,
  onSend,
  onCancel,
}: AIChatInputProps) {
  const canSend =
    !isPending &&
    value.trim().length > 0 &&
    value.length <=
      AI_CHAT_CONFIG.maxMessageLength;

  function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (canSend) {
      onSend();
    }
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLTextAreaElement>,
  ) {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();

      if (canSend) {
        onSend();
      }
    }
  }

  return (
    <div
      className="
        shrink-0 border-t
        bg-background px-3 py-3
        sm:px-4
      "
    >
      <form
        onSubmit={handleSubmit}
        className="space-y-2"
      >
        <div className="flex items-end gap-2">
          <Textarea
            value={value}
            onChange={(event) =>
              onChange(event.target.value)
            }
            onKeyDown={handleKeyDown}
            placeholder="Ask EcoLoop AI..."
            aria-label="Your message"
            maxLength={
              AI_CHAT_CONFIG.maxMessageLength
            }
            rows={2}
            className="
              min-h-12 max-h-32
              resize-none rounded-xl
              text-sm
            "
          />

          {isPending ? (
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={onCancel}
              aria-label="Cancel AI request"
              title="Cancel request"
              className="
                size-11 shrink-0 rounded-xl
              "
            >
              <Square
                className="size-4"
                aria-hidden="true"
              />
            </Button>
          ) : (
            <Button
              type="submit"
              size="icon"
              disabled={!canSend}
              aria-label="Send message"
              title="Send message"
              className="
                size-11 shrink-0 rounded-xl
              "
            >
              <Send
                className="size-4"
                aria-hidden="true"
              />
            </Button>
          )}
        </div>

        <div
          className="
            flex items-center
            justify-between gap-2
            text-[10px]
            text-muted-foreground
          "
        >
          <span>
            Enter to send
          </span>

          <span className="tabular-nums">
            {value.length}/
            {AI_CHAT_CONFIG.maxMessageLength}
          </span>
        </div>
      </form>

      <p
        className="
          mt-2 text-center text-[10px]
          leading-relaxed
          text-muted-foreground
        "
      >
        {AI_DISCLAIMER}
      </p>
    </div>
  );
}
