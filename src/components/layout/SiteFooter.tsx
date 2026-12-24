import { getLocale, getTranslations } from "next-intl/server";
import { cacheLife } from "next/cache";
import type { ReactNode } from "react";

import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { Link } from "@/lib/i18n/navigation";

import styles from "./SiteFooter.module.css";

// The year is computed once and cached for a day instead of on every request.
async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

type SiteFooterProps = {
  // Shown between the copyright line and the privacy link.
  children?: ReactNode;
};

export async function SiteFooter({ children }: SiteFooterProps) {
  const locale = await getLocale();
  const t = await getTranslations("footer");
  const year = await getCurrentYear();

  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <p>
          © {year} {siteConfig.name}. {t("rights")}
        </p>
        {children}
        <div className={styles.links}>
          {/* A file, not a page: a plain link */}
          <a href={`/${locale}/rss.xml`} className={styles.link}>
            {t("rss")}
          </a>
          <Link href="/privacy" className={styles.link}>
            {t("privacy")}
          </Link>
        </div>
      </Container>
    </footer>
  );
}
