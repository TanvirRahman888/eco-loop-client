
import type { ReactNode } from "react";

import {
  PublicShell,
} from "@/components/public/public-shell";

// =====================================
// Public Website Layout
// =====================================

export default function PublicLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <PublicShell>
      {children}
    </PublicShell>
  );
}
