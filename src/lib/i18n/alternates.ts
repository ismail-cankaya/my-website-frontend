import type { Metadata } from "next";

import { getPathname } from "./navigation";
import { LOCALES, type AppLocale } from "./routing";

type Href = Parameters<typeof getPathname>[0]["href"];

// Builds the <link rel="canonical"> and <link rel="alternate" hreflang="..."> tags.
// They tell search engines that /tr/projeler and /en/projects are the same page in two languages.
// hrefFor returns the page's address in a given language (slugs can differ per language).
export function buildAlternates(
  currentLocale: AppLocale,
  hrefFor: (locale: AppLocale) => Href,
): Metadata["alternates"] {
  const languages: Record<string, string> = {};

  for (const locale of LOCALES) {
    languages[locale] = getPathname({ locale, href: hrefFor(locale) });
  }

  return { canonical: languages[currentLocale], languages };
}
