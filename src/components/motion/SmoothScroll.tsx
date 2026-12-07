"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useReducedMotion } from "motion/react";
import { useEffect } from "react";

// Makes wheel scrolling glide instead of jumping in steps.
// Renders nothing; it only starts Lenis after the page is in the browser.
export function SmoothScroll() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({ autoRaf: true, anchors: true });

    return () => lenis.destroy();
  }, [prefersReducedMotion]);

  return null;
}
