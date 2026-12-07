"use client";

import { useLocale, useTranslations } from "next-intl";

import { Link, usePathname } from "@/lib/i18n/navigation";
import { LOCALES } from "@/lib/i18n/routing";

import styles from "./LanguageSwitcher.module.css";

// "TR / EN" switch. Keeps the visitor on the same page, only the language changes:
// /tr/projects  ->  /en/projects
export function LanguageSwitcher() {
  const t = useTranslations("language");
  const currentLocale = useLocale();
  const pathname = usePathname();

  return (
    <nav aria-label={t("label")} className={styles.switcher}>
      {LOCALES.map((locale) => {
        const isCurrent = locale === currentLocale;

        return (
          <Link
            key={locale}
            href={pathname}
            locale={locale}
            lang={locale}
            hrefLang={locale}
            aria-label={t(locale)}
            aria-current={isCurrent ? "true" : undefined}
            className={isCurrent ? `${styles.option} ${styles.current}` : styles.option}
          >
            {locale.toUpperCase()}
          </Link>
        );
      })}
    </nav>
  );
}
