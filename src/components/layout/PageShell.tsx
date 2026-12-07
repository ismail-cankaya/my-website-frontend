import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import styles from "./PageShell.module.css";

export type PageTheme = "navy" | "sand";

type PageShellProps = {
  theme: PageTheme;
  children: ReactNode;
};

// Frame shared by every public page: skip link, header, main content, footer.
// The theme is set once here, so one page always has one background (decision 005).
export async function PageShell({ theme, children }: PageShellProps) {
  const t = await getTranslations("navigation");

  return (
    <div data-theme={theme} className={styles.shell}>
      <a href="#main-content" className={`visually-hidden ${styles.skipLink}`}>
        {t("skipToContent")}
      </a>
      <SiteHeader />
      <main id="main-content" className={styles.main}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
