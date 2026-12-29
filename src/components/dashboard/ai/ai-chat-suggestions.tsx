
"use client";

import {
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import {
  AI_SUGGESTED_QUESTIONS,
} from "@/config/ai";

// =====================================
// Suggested Question Properties
// =====================================

interface AIChatSuggestionsProps {
  disabled?: boolean;

  onSelect: (question: string) => void;
}

// =====================================
// Suggested Questions Component
// =====================================

export function AIChatSuggestions({
  disabled = false,
  onSelect,
}: AIChatSuggestionsProps) {
  return (
    <div className="space-y-2">
      <div
        className="
          flex items-center gap-1.5
          text-xs font-medium
          text-muted-foreground
        "
      >
        <Sparkles
          className="size-3.5 text-primary"
          aria-hidden="true"
        />

        Suggested questions
      </div>

      <div className="grid gap-2">
        {AI_SUGGESTED_QUESTIONS.map(
          (question) => (
            <button
              key={question}
              type="button"
              disabled={disabled}
              onClick={() =>
                onSelect(question)
              }
              className="
                group flex w-full
                items-center justify-between
                gap-2 rounded-xl border
                bg-background px-3 py-2.5
                text-left text-xs
                transition-colors
                hover:border-primary/40
                hover:bg-primary/5
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-ring
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              <span>
                {question}
              </span>

              <ArrowUpRight
                className="
                  size-3.5 shrink-0
                  text-muted-foreground
                  group-hover:text-primary
                "
                aria-hidden="true"
              />
            </button>
          ),
        )}
      </div>
    </div>
  );
}
