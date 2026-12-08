import type { ReactNode } from "react";

import styles from "./SectionHeading.module.css";

type SectionHeadingProps = {
  title: string;
  eyebrow?: string;
  lead?: string;
  // Usually an ArrowLink ("All projects →"), placed on the right on wide screens.
  action?: ReactNode;
  // Changes only the HTML level, not the look.
  level?: "h1" | "h2";
};

// The heading block that opens a section: small label, big title, optional intro and link.
export function SectionHeading({
  title,
  eyebrow,
  lead,
  action,
  level = "h2",
}: SectionHeadingProps) {
  const Title = level;

  return (
    <div className={styles.heading}>
      <div className={styles.text}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <Title className={`h2 ${styles.title}`}>{title}</Title>
        {lead && <p className={`lead muted ${styles.lead}`}>{lead}</p>}
      </div>
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
