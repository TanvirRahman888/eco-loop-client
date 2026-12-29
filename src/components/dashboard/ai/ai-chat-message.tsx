
import Link from "next/link";

import {
  Bot,
  UserRound,
} from "lucide-react";

import {
  AI_ALLOWED_ROUTES,
} from "@/config/ai";

import type {
  AIChatMessage,
} from "@/types/ai";

// =====================================
// Approved Navigation Routes
// =====================================

const allowedRoutes = new Set<string>(
  AI_ALLOWED_ROUTES,
);

// =====================================
// Safe Inline Content Renderer
// =====================================

function SafeInlineContent({
  content,
}: {
  content: string;
}) {
  const pattern =
    /(\[[^\[\]\r\n]+\]\([^()\s]+\)|\*\*[^*\r\n]+\*\*|`[^`\r\n]+`)/gu;

  const parts = content.split(pattern);

  return (
    <>
      {parts.map((part, index) => {
        const link = part.match(
          /^\[([^\[\]\r\n]+)\]\(([^()\s]+)\)$/u,
        );

        if (link) {
          const label = link[1];

          const destination = link[2];

          if (
            allowedRoutes.has(destination)
          ) {
            return (
              <Link
                key={index}
                href={destination}
                className="
                  font-medium text-primary
                  underline underline-offset-4
                  hover:opacity-80
                "
              >
                {label}
              </Link>
            );
          }

          // Unapproved destinations are
          // rendered as plain text.

          return (
            <span key={index}>
              {label}
            </span>
          );
        }

        if (
          part.startsWith("**") &&
          part.endsWith("**") &&
          part.length > 4
        ) {
          return (
            <strong key={index}>
              {part.slice(2, -2)}
            </strong>
          );
        }

        if (
          part.startsWith("`") &&
          part.endsWith("`") &&
          part.length > 2
        ) {
          return (
            <code
              key={index}
              className="
                rounded bg-muted
                px-1 py-0.5 text-xs
              "
            >
              {part.slice(1, -1)}
            </code>
          );
        }

        return (
          <span key={index}>
            {part}
          </span>
        );
      })}
    </>
  );
}

// =====================================
// Chat Message Properties
// =====================================

interface AIChatMessageProps {
  message: AIChatMessage;
}

// =====================================
// Chat Message Component
// =====================================

export function AIChatMessageBubble({
  message,
}: AIChatMessageProps) {
  const isUser =
    message.role === "user";

  return (
    <div
      className={`
        flex items-start gap-2
        ${isUser ? "justify-end" : "justify-start"}
      `}
    >
      {!isUser && (
        <div
          className="
            flex size-8 shrink-0
            items-center justify-center
            rounded-xl bg-primary/10
            text-primary
          "
        >
          <Bot
            className="size-4"
            aria-hidden="true"
          />
        </div>
      )}

      <div
        className={`
          min-w-0 max-w-[85%]
          rounded-2xl px-3 py-2.5
          text-sm leading-relaxed
          ${
            isUser
              ? "rounded-tr-sm bg-primary text-primary-foreground"
              : "rounded-tl-sm border bg-muted/60 text-foreground"
          }
        `}
      >
        <div
          className="
            whitespace-pre-wrap
            overflow-wrap:anywhere
            [wrap-anywhere]
          "
        >
          {isUser ? (
            message.content
          ) : (
            <SafeInlineContent
              content={message.content}
            />
          )}
        </div>
      </div>

      {isUser && (
        <div
          className="
            flex size-8 shrink-0
            items-center justify-center
            rounded-xl bg-muted
            text-muted-foreground
          "
        >
          <UserRound
            className="size-4"
            aria-hidden="true"
          />
        </div>
      )}
    </div>
  );
}
