import { defineRouting } from "next-intl/routing";

export const LOCALES = ["tr", "en"] as const;
export const DEFAULT_LOCALE = "tr";

export type AppLocale = (typeof LOCALES)[number];

// Single source of truth for language routing: /tr/..., /en/...
export const routing = defineRouting({
  locales: LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: "always",
});

export function isAppLocale(value: string | undefined): value is AppLocale {
  return LOCALES.some((locale) => locale === value);
}
