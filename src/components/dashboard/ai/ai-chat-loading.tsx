
import { Bot } from "lucide-react";

// =====================================
// AI Chat Loading Indicator
// =====================================

export function AIChatLoading() {
  return (
    <div
      role="status"
      aria-label="EcoLoop AI is preparing a response"
      className="flex items-start gap-2"
    >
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

      <div
        className="
          flex items-center gap-2
          rounded-2xl rounded-tl-sm
          border bg-muted/60
          px-3 py-3
        "
      >
        <div
          className="
            flex items-center gap-1
          "
          aria-hidden="true"
        >
          <span
            className="
              size-1.5 rounded-full
              bg-primary
              motion-safe:animate-bounce
              [animation-delay-[-0.3s]]
            "
          />

          <span
            className="
              size-1.5 rounded-full
              bg-primary
              motion-safe:animate-bounce
              [animation-delay-[-0.15s]]
            "
          />

          <span
            className="
              size-1.5 rounded-full
              bg-primary
              motion-safe:animate-bounce
            "
          />
        </div>

        <span
          className="
            text-xs text-muted-foreground
          "
        >
          Thinking...
        </span>
      </div>
    </div>
  );
}
