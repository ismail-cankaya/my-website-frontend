import type { ReactNode } from "react";

import styles from "./PageTransition.module.css";

// Wraps every page (via template.tsx). A template is re-created on each navigation,
// so this short entrance animation plays every time a new page opens.
export function PageTransition({ children }: { children: ReactNode }) {
  return <div className={styles.page}>{children}</div>;
}
