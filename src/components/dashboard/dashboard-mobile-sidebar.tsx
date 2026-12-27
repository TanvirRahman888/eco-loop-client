
"use client";

import { useState } from "react";

import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import {
  DashboardSidebar,
} from "@/components/dashboard/dashboard-sidebar";

import type { UserRole } from "@/types/status";

// =====================================
// Mobile Sidebar Properties
// =====================================

interface DashboardMobileSidebarProps {
  role: UserRole;
}

// =====================================
// Mobile Dashboard Sidebar
// =====================================

export function DashboardMobileSidebar({
  role,
}: DashboardMobileSidebarProps) {
  const [open, setOpen] =
    useState(false);

  return (
    <Sheet
      open={open}
      onOpenChange={setOpen}
    >
      <SheetTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="shrink-0 lg:hidden"
          aria-label="Open dashboard navigation"
        >
          <Menu
            className="size-5"
            aria-hidden="true"
          />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="left"
        className="
          flex w-[min(85vw,300px)]
          flex-col gap-0 p-0
        "
      >
        <SheetHeader className="sr-only">
          <SheetTitle>
            Dashboard navigation
          </SheetTitle>

          <SheetDescription>
            Navigate your EcoLoop workspace.
          </SheetDescription>
        </SheetHeader>

        <DashboardSidebar
          role={role}
          className="min-h-0 flex-1"
          onNavigate={() =>
            setOpen(false)
          }
        />
      </SheetContent>
    </Sheet>
  );
}
