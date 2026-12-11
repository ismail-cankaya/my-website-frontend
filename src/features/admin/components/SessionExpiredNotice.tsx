import { useTranslations } from "next-intl";

import { getLoginPath } from "../adminGate";
import styles from "./SessionExpiredNotice.module.css";

// The session ended while editing (401). The form stays as it is: the admin
// signs in again in a new tab, comes back and presses the button again.
// returnPath: the form's own address, opened after signing in.
export function SessionExpiredNotice({ returnPath }: { returnPath: string }) {
  const t = useTranslations("admin.session");

  return (
    <div role="alert" className={styles.notice}>
      <p>{t("message")}</p>
      <a href={getLoginPath(returnPath)} target="_blank" rel="noopener" className={styles.link}>
        {t("signIn")}
      </a>
    </div>
  );
}
