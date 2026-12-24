"use client";

import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import type { ComponentProps } from "react";

import { Link, usePathname } from "@/lib/i18n/navigation";
import { LOCALES } from "@/lib/i18n/routing";

import styles from "./LanguageSwitcher.module.css";

type LinkHref = ComponentProps<typeof Link>["href"];

// "TR / EN" switch. Keeps the visitor on the same page, only the language changes:
// /tr/projeler  ->  /en/projects
// usePathname gives the folder name ("/projects/[slug]"), useParams gives the values
// ({ slug: "gorev-takibi" }); Link turns them into the address of the other language.
// A slug that belongs to the other language is corrected by the page with a redirect.
export function LanguageSwitcher() {
  const t = useTranslations("language");
  const currentLocale = useLocale();
  const pathname = usePathname();
  const params = useParams();

  // The pathname and the params come from the same address, so they always match;
  // TypeScript cannot prove that, hence the type assertion.
  const href = { pathname, params } as LinkHref;

  return (
    <nav aria-label={t("label")} className={styles.switcher}>
      {LOCALES.map((locale) => {
        const isCurrent = locale === currentLocale;

        return (
          <Link
            key={locale}
            href={href}
            locale={locale}
            lang={locale}
            hrefLang={locale}
            // Starts with the visible letters, so voice control finds it by them.
            aria-label={`${locale.toUpperCase()}, ${t(locale)}`}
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
