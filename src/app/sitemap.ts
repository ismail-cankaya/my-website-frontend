import type { MetadataRoute } from "next";

import { getPosts } from "@/features/posts/api";
import { getPostHref } from "@/features/posts/paths";
import { getProjects } from "@/features/projects/api";
import { buildAlternates } from "@/lib/i18n/alternates";
import { LOCALES } from "@/lib/i18n/routing";
import { absoluteUrl } from "@/lib/seo/absoluteUrl";

type HrefFor = Parameters<typeof buildAlternates>[1];

const FIXED_PAGES = ["/", "/projects", "/blog", "/about", "/contact", "/privacy"] as const;

// One entry per language; each names the page's address in every language.
function toEntries(hrefFor: HrefFor, lastModified?: string): MetadataRoute.Sitemap {
  return LOCALES.map((locale) => {
    const { canonical, languages } = buildAlternates(locale, hrefFor);
    const addresses = Object.entries(languages).map(([name, path]) => [name, absoluteUrl(path)]);

    return {
      url: absoluteUrl(canonical),
      alternates: { languages: Object.fromEntries(addresses) },
      ...(lastModified && { lastModified }),
    };
  });
}

// /sitemap.xml: every public page. The list of news only while there is news.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, posts] = await Promise.all([getProjects(LOCALES[0]), getPosts(LOCALES[0])]);
  const hasNews = posts.some((post) => post.type === "news");

  return [
    ...FIXED_PAGES.flatMap((page) => toEntries(() => page)),
    ...(hasNews ? toEntries(() => "/news") : []),
    ...projects.flatMap((project) =>
      toEntries((locale) => ({
        pathname: "/projects/[slug]",
        params: { slug: project.slugs[locale] },
      })),
    ),
    ...posts.flatMap((post) =>
      toEntries((locale) => getPostHref(post.type, post.slugs[locale]), post.publishedAt),
    ),
  ];
}
