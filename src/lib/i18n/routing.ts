import { defineRouting } from "next-intl/routing";

export const LOCALES = ["tr", "en"] as const;
export const DEFAULT_LOCALE = "tr";

export type AppLocale = (typeof LOCALES)[number];

// Single source of truth for language routing: /tr/..., /en/...
// Left: the folder name inside src/app. Right: the address the visitor sees.
// Page slugs (/projeler/gorev-takibi) are localized too, see features/projects/api.ts
// and features/posts/api.ts.
export const routing = defineRouting({
  locales: LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: "always",
  // The pages name their other languages themselves (alternates.ts). The proxy
  // cannot: it does not know that a project has another slug in each language.
  alternateLinks: false,
  pathnames: {
    "/": "/",
    "/projects": { tr: "/projeler", en: "/projects" },
    "/projects/[slug]": { tr: "/projeler/[slug]", en: "/projects/[slug]" },
    "/blog": "/blog",
    "/blog/[slug]": "/blog/[slug]",
    "/news": { tr: "/haberler", en: "/news" },
    "/news/[slug]": { tr: "/haberler/[slug]", en: "/news/[slug]" },
    "/about": { tr: "/hakkimda", en: "/about" },
    "/contact": { tr: "/iletisim", en: "/contact" },
    "/privacy": { tr: "/gizlilik", en: "/privacy" },
    // Draft previews for signed-in admins (Phase 6): the same address in both languages.
    "/preview/projects/[id]": "/preview/projects/[id]",
    "/preview/posts/[id]": "/preview/posts/[id]",
  },
});

export type AppPathname = keyof typeof routing.pathnames;

export function isAppLocale(value: string | undefined): value is AppLocale {
  return LOCALES.some((locale) => locale === value);
}
