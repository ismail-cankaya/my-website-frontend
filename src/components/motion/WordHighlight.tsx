"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Fragment, useRef } from "react";

import { useSharedScrollProgress } from "./ScrollProgressContext";

const DIM_OPACITY = 0.18;

type WordHighlightProps = {
  text: string;
  className?: string;
};

type WordProps = {
  word: string;
  progress: MotionValue<number>;
  // The part of the scroll range in which this word lights up, e.g. [0.2, 0.25].
  range: [number, number];
};

function Word({ word, progress, range }: WordProps) {
  const opacity = useTransform(progress, range, [DIM_OPACITY, 1]);

  return (
    <motion.span data-motion style={{ opacity }}>
      {word}
    </motion.span>
  );
}

// A large paragraph whose words light up one after another as the page scrolls.
// Starts when the paragraph's top reaches 85% of the screen,
// ends when its bottom reaches 60%.
// Inside a pinned section (FilmStrip) it follows that section's progress instead.
// With reduced motion, the data-motion rule in globals.css shows every word fully.
export function WordHighlight({ text, className }: WordHighlightProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const sharedProgress = useSharedScrollProgress();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.6"],
  });
  const progress = sharedProgress ?? scrollYProgress;

  const words = text.split(" ");

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = (index + 1) / words.length;

        return (
          // Words are static and never reorder, so the position is a stable key.
          <Fragment key={index}>
            <Word word={word} progress={progress} range={[start, end]} />
            {index < words.length - 1 && " "}
          </Fragment>
        );
      })}
    </p>
  );
}
