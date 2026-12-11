"use client";

import { useTranslations } from "next-intl";
import { useRef, type KeyboardEvent } from "react";

import { LOCALES, type AppLocale } from "@/lib/i18n/routing";

import styles from "./LanguageTabs.module.css";

type LanguageTabsProps = {
  active: AppLocale;
  onChange: (locale: AppLocale) => void;
  // A language with a field the API rejected gets a red dot.
  invalid: Record<AppLocale, boolean>;
};

export function getTabId(locale: AppLocale): string {
  return `language-tab-${locale}`;
}

export function getPanelId(locale: AppLocale): string {
  return `language-panel-${locale}`;
}

// The Turkish / English tabs above the texts (Decision 4, A).
// WAI-ARIA tabs pattern: only the selected tab is in the Tab order;
// the left and right arrow keys move between tabs.
export function LanguageTabs({ active, onChange, invalid }: LanguageTabsProps) {
  const t = useTranslations("admin.languages");
  const tabs = useRef(new Map<AppLocale, HTMLButtonElement>());

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();

    const step = event.key === "ArrowRight" ? 1 : -1;
    const index = LOCALES.indexOf(active);
    const next = LOCALES[(index + step + LOCALES.length) % LOCALES.length];
    onChange(next);
    tabs.current.get(next)?.focus();
  }

  return (
    <div role="tablist" aria-label={t("label")} className={styles.tabs}>
      {LOCALES.map((locale) => {
        const isActive = locale === active;
        return (
          <button
            key={locale}
            ref={(element) => {
              if (element) tabs.current.set(locale, element);
            }}
            type="button"
            role="tab"
            id={getTabId(locale)}
            // The name says it in words: "English, eksik alan var". Given as one
            // label so every browser reads it the same (the tab is a flex box).
            aria-label={invalid[locale] ? `${t(locale)}, ${t("missingFields")}` : undefined}
            aria-selected={isActive}
            aria-controls={getPanelId(locale)}
            tabIndex={isActive ? 0 : -1}
            className={styles.tab}
            onClick={() => onChange(locale)}
            onKeyDown={handleKeyDown}
          >
            {t(locale)}
            {invalid[locale] && <span className={styles.dot} aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
}
