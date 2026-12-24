import { getLocale, getTranslations } from "next-intl/server";
import { cacheLife } from "next/cache";

import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { Link } from "@/lib/i18n/navigation";
import { isAppLocale } from "@/lib/i18n/routing";

import styles from "./SiteFooter.module.css";

// The year is computed once and cached for a day instead of on every request.
async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const t = await getTranslations("footer");
  const locale = await getLocale();
  const year = await getCurrentYear();
  const location = isAppLocale(locale) ? siteConfig.location[locale] : siteConfig.location.tr;

  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <p>
          © {year} {siteConfig.name}. {t("rights")}
        </p>
        <p>{location}</p>
        <Link href="/privacy" className={styles.link}>
          {t("privacy")}
        </Link>
      </Container>
    </footer>
  );
}
