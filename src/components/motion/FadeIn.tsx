import type { CSSProperties, ReactNode } from "react";

import styles from "./FadeIn.module.css";

type FadeInProps = {
  children: ReactNode;
  // Milliseconds to wait after the page opens (e.g. until a LineReveal finishes).
  delay?: number;
  className?: string;
};

// Fades content in once, when the page opens. Pure CSS, no JavaScript.
export function FadeIn({ children, delay = 0, className }: FadeInProps) {
  const classNames = [styles.fadeIn, className].filter(Boolean).join(" ");

  return (
    <div className={classNames} style={{ "--fade-delay": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}
