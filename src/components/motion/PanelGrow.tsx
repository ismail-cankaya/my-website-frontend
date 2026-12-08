"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

const START_SCALE = 0.94;

type PanelGrowProps = {
  children: ReactNode;
  className?: string;
};

// Wraps a rounded panel. The panel starts slightly narrower (94%) and widens to
// full size while its top edge travels from the bottom of the screen to the middle.
export function PanelGrow({ children, className }: PanelGrowProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: panelRef,
    offset: ["start end", "start center"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [START_SCALE, 1]);

  return (
    <motion.div
      ref={panelRef}
      className={className}
      data-motion
      style={{ scale, transformOrigin: "center top" }}
    >
      {children}
    </motion.div>
  );
}
