import type { CSSProperties } from "react";

import styles from "./LineReveal.module.css";

type HeadingTag = "h1" | "h2" | "p";

type LineRevealProps = {
  lines: string[];
  as?: HeadingTag;
  className?: string;
};

// Big headline that rises line by line from behind a mask when the page opens.
// Pure CSS: works before JavaScript loads, so the headline is never blank.
export function LineReveal({ lines, as: Tag = "h1", className }: LineRevealProps) {
  return (
    <Tag className={className}>
      {lines.map((line, index) => (
        <span key={line} className={styles.line}>
          <span className={styles.text} style={{ "--line-index": index } as CSSProperties}>
            {line}{" "}
          </span>
        </span>
      ))}
    </Tag>
  );
}
