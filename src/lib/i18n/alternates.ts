import { getPathname } from "./navigation";
import { DEFAULT_LOCALE, LOCALES, type AppLocale } from "./routing";

type Href = Parameters<typeof getPathname>[0]["href"];

type Alternates = {
  canonical: string;
  // "tr", "en" and "x-default".
  languages: Record<string, string>;
};

// Builds the <link rel="canonical"> and <link rel="alternate" hreflang="..."> tags.
// They tell search engines that /tr/projeler and /en/projects are the same page in two languages.
// hrefFor returns the page's address in a given language (slugs can differ per language).
export function buildAlternates(
  currentLocale: AppLocale,
  hrefFor: (locale: AppLocale) => Href,
): Alternates {
  const addressIn = (locale: AppLocale) => getPathname({ locale, href: hrefFor(locale) });
  const languages: Record<string, string> = {};

  for (const locale of LOCALES) {
    languages[locale] = addressIn(locale);
  }
  // For visitors whose language is neither of the two.
  languages["x-default"] = addressIn(DEFAULT_LOCALE);

  return { canonical: addressIn(currentLocale), languages };
}
