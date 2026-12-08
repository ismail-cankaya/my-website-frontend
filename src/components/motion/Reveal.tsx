"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { DURATION_REVEAL_SECONDS, EASE_OUT, STAGGER_SECONDS } from "./motionTokens";

type RevealProps = {
  children: ReactNode;
  // Position in a group: each next item starts 80ms later.
  index?: number;
  className?: string;
};

// Fades and lifts its content into place the first time it scrolls into view.
// With reduced motion, the data-motion rule in globals.css shows it in place at once.
export function Reveal({ children, index = 0, className }: RevealProps) {
  return (
    <motion.div
      data-motion
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{
        duration: DURATION_REVEAL_SECONDS,
        ease: EASE_OUT,
        delay: index * STAGGER_SECONDS,
      }}
    >
      {children}
    </motion.div>
  );
}
