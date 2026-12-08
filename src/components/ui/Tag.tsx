import type { ReactNode } from "react";

import styles from "./Tag.module.css";

type TagProps = {
  children: ReactNode;
};

// A small rounded label: a project's category, a post's type.
export function Tag({ children }: TagProps) {
  return <span className={styles.tag}>{children}</span>;
}
