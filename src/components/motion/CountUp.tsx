"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

import { formatMetric, type MetricFormat } from "@/lib/format/formatMetric";

import { DURATION_COUNT_SECONDS, EASE_OUT } from "./motionTokens";

type CountUpProps = {
  value: number;
  locale: string;
  format?: MetricFormat;
  decimals?: number;
  className?: string;
};

// A number that counts up from 0 the first time it scrolls into view.
// The server already writes the final number, so it is correct without JavaScript
// and with reduced motion. Screen readers always hear the final number only.
export function CountUp({ value, locale, format, decimals, className }: CountUpProps) {
  const numberRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(numberRef, { once: true, amount: 0.6 });
  const prefersReducedMotion = useReducedMotion();

  const finalText = formatMetric(value, { locale, format, decimals });

  useEffect(() => {
    const element = numberRef.current;
    if (!element || prefersReducedMotion) return;

    function show(current: number) {
      if (element) element.textContent = formatMetric(current, { locale, format, decimals });
    }

    // Not visible yet: wait at 0, so the count is seen from the beginning.
    if (!isInView) {
      show(0);
      return;
    }

    const controls = animate(0, value, {
      duration: DURATION_COUNT_SECONDS,
      ease: EASE_OUT,
      onUpdate: show,
    });

    return () => controls.stop();
  }, [isInView, prefersReducedMotion, value, locale, format, decimals]);

  return (
    <span className={className}>
      <span ref={numberRef} aria-hidden="true">
        {finalText}
      </span>
      <span className="visually-hidden">{finalText}</span>
    </span>
  );
}
