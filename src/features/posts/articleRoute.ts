import type { Metadata } from "next";
import { getLocale } from "next-intl/server";

import { buildPageMetadata } from "@/lib/seo/pageMetadata";
import { toSlugParams } from "@/lib/static-params";

import { getAllPostSlugs, getPost } from "./api";
import { getPostHref } from "./paths";
import type { PostType } from "./types";

// The parts of an article route that both route files (blog and news) share.

// Build every article page ahead of time with every slug of every language and type.
// Wrong addresses (other language, other type) then redirect with a real HTTP 307,
// decided at build time instead of inside a streamed 200 response (see Phase 3a notes).
// Posts published after the build get their page on the first visit (and keep it).
export async function getArticleStaticParams() {
  return toSlugParams(await getAllPostSlugs());
}

// <title>, description, canonical and hreflang links with each language's own slug.
// An address the page redirects from (other language or type) needs none.
export async function getArticleMetadata(type: PostType, slug: string): Promise<Metadata> {
  const locale = await getLocale();
  const post = await getPost(locale, slug);

  if (!post || post.type !== type || post.slug !== slug) return {};

  return buildPageMetadata({
    locale,
    title: post.title,
    description: post.excerpt,
    image: post.image,
    publishedAt: post.publishedAt,
    hrefFor: (language) => getPostHref(post.type, post.slugs[language]),
  });
}
