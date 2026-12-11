import { cacheLife, cacheTag } from "next/cache";

import { requestJson, requestPage } from "@/lib/api-client";
import { CONTENT_TAGS } from "@/lib/content-cache";
import { LOCALES, type AppLocale } from "@/lib/i18n/routing";
import { isMissing, publicApiUrl } from "@/lib/public-api";

import { getReadingMinutes } from "./readingTime";
import type { LocalizedPost, PostBody, PostSummary, PostType } from "./types";

// Facade: the only door to post data. Components call these functions and
// never know where the data comes from: the API's public post endpoints.
// Answers are cached for an hour at most; publishing in the admin panel empties
// the cache at once (tag "posts", see lib/content-cache.ts).

const LATEST_LIMIT = 3;
const RELATED_LIMIT = 2;
// The most posts the API sends in one page.
const PAGE_SIZE = 50;

// A post as the API sends it: the summary and its body.
type PostAnswer = PostSummary & { body: PostBody };

function getPostsPageUrl(locale: AppLocale, type: PostType | undefined, page: number): string {
  return publicApiUrl("/posts", {
    locale,
    type,
    page: String(page),
    pageSize: String(PAGE_SIZE),
  });
}

// The API sends lists in pages; the site's lists show every post, so every page is read.
async function readEveryPage(locale: AppLocale, type?: PostType): Promise<PostSummary[]> {
  const posts: PostSummary[] = [];
  let hasMore = true;

  for (let page = 1; hasMore; page += 1) {
    const { data, meta } = await requestPage<PostSummary>(getPostsPageUrl(locale, type, page));
    posts.push(...data);
    hasMore = data.length > 0 && posts.length < meta.total;
  }

  return posts;
}

/** Every published post, or only one type ("blog" | "news"), newest first. */
export async function getPosts(locale: AppLocale, type?: PostType): Promise<PostSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAGS.posts);

  return readEveryPage(locale, type);
}

export async function getLatestPosts(
  locale: AppLocale,
  limit = LATEST_LIMIT,
): Promise<PostSummary[]> {
  const posts = await getPosts(locale);

  return posts.slice(0, limit);
}

/**
 * A post by its address, or null when there is no such post.
 * The slug may come from any language, and the post may be of the other type
 * (a blog slug under /haberler). The answer carries the post's own `type` and
 * `slug` in `locale`: when they differ from the address, the page redirects.
 */
export async function getPost(locale: AppLocale, slug: string): Promise<LocalizedPost | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAGS.posts);

  try {
    const path = `/posts/${encodeURIComponent(slug)}`;
    const post = await requestJson<PostAnswer>(publicApiUrl(path, { locale }));
    return { ...post, readingMinutes: getReadingMinutes(post.body) };
  } catch (error) {
    if (isMissing(error)) return null;
    throw error;
  }
}

// "Other posts" under an article: the newest posts except the current one.
export async function getRelatedPosts(
  locale: AppLocale,
  currentId: string,
  limit = RELATED_LIMIT,
): Promise<PostSummary[]> {
  const posts = await getPosts(locale);

  return posts.filter((post) => post.id !== currentId).slice(0, limit);
}

// Every slug in every language, for building the article pages ahead of time.
export async function getAllPostSlugs(): Promise<string[]> {
  const posts = await getPosts(LOCALES[0]);

  return posts.flatMap((post) => LOCALES.map((locale) => post.slugs[locale]));
}
