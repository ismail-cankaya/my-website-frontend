"use client";

import { motion, useScroll } from "motion/react";

import styles from "./ReadingProgress.module.css";

// A thin line at the very top of an article page that fills up while reading.
// scrollYProgress goes from 0 (top of the page) to 1 (bottom); the line is scaled
// horizontally by that amount, so only `transform` changes (no layout work).
//
// No data-motion attribute on purpose: the line does not animate on its own, it only
// mirrors the scroll position. With reduced motion it keeps working, like a scrollbar.
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div className={styles.bar} style={{ scaleX: scrollYProgress }} aria-hidden="true" />
  );
}
