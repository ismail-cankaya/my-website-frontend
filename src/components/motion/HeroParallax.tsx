"use client";

import { motion, useScroll, useTransform } from "motion/react";
import type { ReactNode } from "react";

type HeroParallaxProps = {
  children: ReactNode;
  className?: string;
};

// How far the page has scrolled, measured in screen heights: 0 at the top, 1 after one screen.
function toScreenProgress(scrollY: number): number {
  if (typeof window === "undefined") return 0;

  return Math.min(scrollY / window.innerHeight, 1);
}

// While the visitor scrolls past the first screen, the hero content
// shrinks a little (100% -> 92%), moves up 60px and fades out.
// With reduced motion, the data-motion rule in globals.css keeps it still.
export function HeroParallax({ children, className }: HeroParallaxProps) {
  const { scrollY } = useScroll();
  const progress = useTransform(scrollY, toScreenProgress);
  const scale = useTransform(progress, [0, 1], [1, 0.92]);
  const y = useTransform(progress, [0, 1], [0, -60]);
  const opacity = useTransform(progress, [0, 0.75], [1, 0]);

  return (
    <motion.div data-motion className={className} style={{ scale, y, opacity }}>
      {children}
    </motion.div>
  );
}
