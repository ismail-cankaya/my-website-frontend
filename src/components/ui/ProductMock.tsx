import type { CSSProperties } from "react";

import styles from "./ProductMock.module.css";

// Simple drawings of product screens, made only with CSS boxes.
// They stand in for real screenshots until images can be uploaded (Phase 6–7).
export type ProductMockVariant = "dashboard" | "list" | "grid" | "code" | "chart";

type ProductMockProps = {
  variant: ProductMockVariant;
  // "fill" stretches to the parent's height (sticky story screens).
  size?: "default" | "small" | "fill";
  className?: string;
};

const CHART_BARS = [40, 65, 50, 80, 60, 90, 70, 85, 55, 95, 75, 88];

const CODE_LINES = [
  "$ deploy --env production",
  "✓ build     12.4s",
  "✓ test      48 passed",
  "✓ release   v2.3.0",
];

function Bars({ count }: { count: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, index) => (
        <b key={index} />
      ))}
    </>
  );
}

function Chart() {
  return (
    <div className={styles.chart}>
      {CHART_BARS.map((height, index) => (
        <span key={index} style={{ "--bar-height": `${height}%` } as CSSProperties} />
      ))}
    </div>
  );
}

function Body({ variant }: { variant: ProductMockVariant }) {
  switch (variant) {
    case "dashboard":
      return (
        <div className={`${styles.body} ${styles.dashboard}`}>
          <div className={styles.sidebar}>
            <Bars count={5} />
          </div>
          <div className={styles.main}>
            <div className={styles.title} />
            <div className={styles.cards}>
              <div />
              <div />
              <div />
            </div>
            <Chart />
          </div>
        </div>
      );
    case "list":
      return (
        <div className={`${styles.body} ${styles.list}`}>
          <Bars count={6} />
        </div>
      );
    case "grid":
      return (
        <div className={`${styles.body} ${styles.grid}`}>
          <div />
          <div />
          <div />
          <div />
        </div>
      );
    case "code":
      return (
        <div className={`${styles.body} ${styles.code}`}>
          {CODE_LINES.map((line) => (
            <code key={line}>{line}</code>
          ))}
        </div>
      );
    case "chart":
      return (
        <div className={`${styles.body} ${styles.chartBody}`}>
          <div className={styles.title} />
          <Chart />
        </div>
      );
  }
}

// Decorative only: hidden from screen readers, the text around it tells the story.
export function ProductMock({ variant, size = "default", className }: ProductMockProps) {
  const classNames = [styles.mock, styles[size], className];

  return (
    <div className={classNames.filter(Boolean).join(" ")} aria-hidden="true">
      <div className={styles.bar}>
        <i />
        <i />
        <i />
      </div>
      <Body variant={variant} />
    </div>
  );
}
