"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

const START_SCALE = 0.86;

type ScaleOnScrollProps = {
  children: ReactNode;
  className?: string;
};

// A product image that grows from 86% to full size while it scrolls into view,
// as if the screen came closer. Full size is reached a little before the image is centered.
export function ScaleOnScroll({ children, className }: ScaleOnScrollProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end 0.9"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.6], [START_SCALE, 1]);

  return (
    <motion.div
      ref={frameRef}
      className={className}
      data-motion
      style={{ scale, transformOrigin: "center top" }}
    >
      {children}
    </motion.div>
  );
}
