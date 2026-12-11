import { useTranslations } from "next-intl";

import type { StatusKind } from "../display";
import styles from "./StatusBadge.module.css";

// A dot and the state in words: "Taslak", "Yayında", "Yayında · değişiklik var",
// "Yayından kaldırıldı". The color helps, the words carry the meaning.
export function StatusBadge({ kind }: { kind: StatusKind }) {
  const t = useTranslations("admin.status");

  return (
    <span className={`${styles.badge} ${styles[kind]}`}>
      <span className={styles.dot} aria-hidden="true" />
      {t(kind)}
    </span>
  );
}
