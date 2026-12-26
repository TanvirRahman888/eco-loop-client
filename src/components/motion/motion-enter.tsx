
"use client";

import type { ReactNode } from "react";

import { motion } from "motion/react";

// =====================================
// Motion Enter Props
// =====================================

interface MotionEnterProps {
  children: ReactNode;

  className?: string;

  delay?: number;
}

// =====================================
// Reusable Entrance Animation
// =====================================

export function MotionEnter({
  children,

  className,

  delay = 0,
}: MotionEnterProps) {
  return (
    <motion.div
      className={className}
      initial={{
        y: 8,
      }}
      animate={{
        y: 0,
      }}
      transition={{
        duration: 0.3,
        delay,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
}
