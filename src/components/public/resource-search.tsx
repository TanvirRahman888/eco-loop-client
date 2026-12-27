"use client";

import {
  Search,
  X,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

// =====================================
// Resource Search Properties
// =====================================

interface ResourceSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
}

// =====================================
// Resource Search
// =====================================

export function ResourceSearch({
  value,
  onChange,
  placeholder = "Search resources...",
  label = "Search resources",
}: ResourceSearchProps) {
  return (
    <div className="relative w-full">
      <Search
        aria-hidden="true"
        className="
          pointer-events-none absolute
          left-3 top-1/2 size-4
          -translate-y-1/2
          text-muted-foreground
        "
      />

      <Input
        type="search"
        aria-label={label}
        value={value}
        maxLength={100}
        placeholder={placeholder}
        onChange={(event) =>
          onChange(event.target.value)
        }
        className="
          h-11 rounded-xl
          pl-10 pr-11
          [&::-webkit-search-cancel-button]:hidden
        "
      />

      {value && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Clear search"
          onClick={() => onChange("")}
          className="
            absolute right-1 top-1/2
            size-9 -translate-y-1/2
          "
        >
          <X className="size-4" />
        </Button>
      )}
    </div>
  );
}