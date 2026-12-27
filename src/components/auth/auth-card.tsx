
"use client";

import type { ReactNode } from "react";

import Link from "next/link";

import { motion } from "motion/react";

import { X } from "lucide-react";

import { ROUTES } from "@/config/routes";

// =====================================
// Authentication Card Properties
// =====================================

interface AuthCardProps {
  title: string;

  description: string;

  children: ReactNode;
}

// =====================================
// Glass Authentication Card
// =====================================

export function AuthCard({
  title,
  description,
  children,
}: AuthCardProps) {
  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 16,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.35,
        ease: "easeOut",
      }}
      aria-labelledby="auth-title"
      className="
        relative rounded-3xl
        border border-white/35
        bg-emerald-950/45
        p-6 text-white
        shadow-2xl shadow-black/25
        backdrop-blur-2xl
        sm:p-9
      "
    >
      {/* Close Button */}

      <Link
        href={ROUTES.public.home}
        aria-label="Return to homepage"
        className="
          absolute right-4 top-4
          flex size-8 items-center justify-center
          rounded-full border border-white/20
          bg-black/20
          transition-colors hover:bg-white/20
        "
      >
        <X className="size-4" />
      </Link>

      {/* Card Header */}

      <div className="mb-7 space-y-2 text-center">
        <h1
          id="auth-title"
          className="
            text-2xl font-bold tracking-tight
            sm:text-3xl
          "
        >
          {title}
        </h1>

        <p className="text-sm leading-relaxed text-white/75">
          {description}
        </p>
      </div>

      {/* Form Content */}

      {children}
    </motion.section>
  );
}
