import { useTranslations } from "next-intl";

import { Panel } from "@/components/ui/Panel";
import { siteConfig } from "@/config/site";

import { LoginForm } from "./LoginForm";
import styles from "./LoginPanel.module.css";

// The sign-in screen: one panel in the middle of the sand page.
export function LoginPanel({ next }: { next: string }) {
  const t = useTranslations("admin");

  return (
    <main className={styles.page}>
      <Panel tone="sand" className={styles.panel}>
        <p className={styles.brand}>
          {siteConfig.name} · {t("nav.brand")}
        </p>
        <h1 className={styles.title}>{t("login.title")}</h1>
        <p className={styles.lead}>{t("login.lead")}</p>
        <LoginForm next={next} />
      </Panel>
    </main>
  );
}
