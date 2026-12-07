"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const STAGGER_SECONDS = 0.08;
const DURATION_SECONDS = 0.8;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
  children: ReactNode;
  // Position in a group: each next item starts 80ms later.
  index?: number;
  className?: string;
};

// Fades and lifts its content into place the first time it scrolls into view.
export function Reveal({ children, index = 0, className }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: DURATION_SECONDS, ease: EASE_OUT, delay: index * STAGGER_SECONDS }}
    >
      {children}
    </motion.div>
  );
}
