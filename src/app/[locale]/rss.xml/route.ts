import { siteConfig } from "@/config/site";
import { getPosts } from "@/features/posts/api";
import { getPostHref } from "@/features/posts/paths";
import { buildRss } from "@/features/posts/rss";
import { getPathname } from "@/lib/i18n/navigation";
import { isAppLocale, LOCALES, type AppLocale } from "@/lib/i18n/routing";
import en from "@/messages/en.json";
import tr from "@/messages/tr.json";

const MESSAGES = { tr, en };

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

function toFullAddress(path: string): string {
  return new URL(path, siteConfig.url).toString();
}

async function buildFeed(locale: AppLocale): Promise<string> {
  const posts = await getPosts(locale, "blog");

  return buildRss({
    title: siteConfig.name,
    description: MESSAGES[locale].posts.blog.metaDescription,
    locale,
    link: toFullAddress(getPathname({ locale, href: "/blog" })),
    feedLink: toFullAddress(`/${locale}/rss.xml`),
    items: posts.map((post) => ({
      title: post.title,
      link: toFullAddress(getPathname({ locale, href: getPostHref(post.type, post.slug) })),
      description: post.excerpt,
      publishedAt: post.publishedAt,
      tags: post.tags,
    })),
  });
}

// /tr/rss.xml and /en/rss.xml: the blog for feed readers.
export async function GET(_request: Request, { params }: RouteContext<"/[locale]/rss.xml">) {
  const { locale } = await params;
  if (!isAppLocale(locale)) return new Response("Not found", { status: 404 });

  return new Response(await buildFeed(locale), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
