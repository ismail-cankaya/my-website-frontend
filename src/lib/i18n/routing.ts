import { defineRouting } from "next-intl/routing";

export const LOCALES = ["tr", "en"] as const;
export const DEFAULT_LOCALE = "tr";

export type AppLocale = (typeof LOCALES)[number];

// Single source of truth for language routing: /tr/..., /en/...
// Left: the folder name inside src/app. Right: the address the visitor sees.
// Page slugs (/projeler/gorev-takibi) are localized too, see features/projects/api.ts.
export const routing = defineRouting({
  locales: LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: "always",
  pathnames: {
    "/": "/",
    "/projects": { tr: "/projeler", en: "/projects" },
    "/projects/[slug]": { tr: "/projeler/[slug]", en: "/projects/[slug]" },
    "/blog": "/blog",
    "/news": { tr: "/haberler", en: "/news" },
    "/about": { tr: "/hakkimizda", en: "/about" },
    "/contact": { tr: "/iletisim", en: "/contact" },
  },
});

export type AppPathname = keyof typeof routing.pathnames;

export function isAppLocale(value: string | undefined): value is AppLocale {
  return LOCALES.some((locale) => locale === value);
}
