import type { Metadata } from "next";
import { getLocale } from "next-intl/server";

import { buildAlternates } from "@/lib/i18n/alternates";

import { getAllPostSlugs, getPost } from "./api";
import { getPostHref } from "./paths";
import type { PostType } from "./types";

// The parts of an article route that both route files (blog and news) share.

// Build every article page ahead of time with every slug of every language and type.
// Wrong addresses (other language, other type) then redirect with a real HTTP 307,
// decided at build time instead of inside a streamed 200 response (see Phase 3a notes).
export async function getArticleStaticParams() {
  const slugs = await getAllPostSlugs();

  return slugs.map((slug) => ({ slug }));
}

// <title>, description, canonical and hreflang links with each language's own slug.
export async function getArticleMetadata(type: PostType, slug: string): Promise<Metadata> {
  const locale = await getLocale();
  const post = await getPost(locale, type, slug);

  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: buildAlternates(locale, (language) => getPostHref(post.type, post.slugs[language])),
  };
}
