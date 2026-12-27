
import type { ReactNode } from "react";

import {
  PublicNavbar,
} from "@/components/public/public-navbar";

import {
  PublicFooter,
} from "@/components/public/public-footer";

// =====================================
// Public Shell Properties
// =====================================

interface PublicShellProps {
  children: ReactNode;
}

// =====================================
// Shared Public Website Shell
// =====================================

export function PublicShell({
  children,
}: PublicShellProps) {
  return (
    <div
      className="
        flex min-h-svh flex-col
        bg-background text-foreground
      "
    >
      <PublicNavbar />

      <main
        id="main-content"
        className="min-w-0 flex-1"
      >
        {children}
      </main>

      <PublicFooter />
    </div>
  );
}
