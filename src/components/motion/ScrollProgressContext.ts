"use client";

import type { MotionValue } from "motion/react";
import { createContext, useContext } from "react";

// A pinned section (FilmStrip) shares how far it has been scrolled (0 → 1)
// with the motion components inside it. Pinned content stays in place on screen,
// so it cannot measure its own scroll progress.
const ScrollProgressContext = createContext<MotionValue<number> | null>(null);

export const ScrollProgressProvider = ScrollProgressContext.Provider;

// null when the component is not inside a pinned section.
export function useSharedScrollProgress(): MotionValue<number> | null {
  return useContext(ScrollProgressContext);
}
