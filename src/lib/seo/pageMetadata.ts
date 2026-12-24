import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import { buildAlternates } from "@/lib/i18n/alternates";
import type { AppLocale } from "@/lib/i18n/routing";
import { getImageUrl, type ContentImage } from "@/lib/media";

// What search engines, and apps that show a link's preview, read about a page.

const OPEN_GRAPH_LOCALES: Record<AppLocale, string> = { tr: "tr_TR", en: "en_US" };

type PageMetadataInput = {
  locale: AppLocale;
  // Without a title the page carries only the site's name (home page).
  title?: string;
  description: string;
  // The page's address in each language.
  hrefFor: Parameters<typeof buildAlternates>[1];
  // The page's own picture; otherwise the site's card (public/og).
  image?: ContentImage | null;
  // Only for articles: ISO date.
  publishedAt?: string;
};

function getPreviewImage(locale: AppLocale, image: ContentImage | null | undefined) {
  if (image) return { url: getImageUrl(image), width: image.width, height: image.height };
  return { url: `/og/${locale}.png`, width: 1200, height: 630 };
}

export function buildPageMetadata(input: PageMetadataInput): Metadata {
  const { locale, title, description, hrefFor, image, publishedAt } = input;
  const alternates = buildAlternates(locale, hrefFor);
  const shared = {
    title: title ?? siteConfig.name,
    description,
    siteName: siteConfig.name,
    locale: OPEN_GRAPH_LOCALES[locale],
    url: alternates.canonical,
    images: [getPreviewImage(locale, image)],
  };

  return {
    ...(title && { title }),
    description,
    alternates,
    openGraph: publishedAt
      ? { ...shared, type: "article", publishedTime: publishedAt }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image" },
  };
}
