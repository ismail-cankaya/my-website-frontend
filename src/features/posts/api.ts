import { LOCALES, type AppLocale } from "@/lib/i18n/routing";

import { MOCK_POSTS } from "./mock-data";
import { getReadingMinutes } from "./readingTime";
import type { LocalizedPost, Post, PostType } from "./types";

// Facade: the only door to post data. Components call these functions and
// never know where the data comes from. Today: mock-data/. Phase 7: the REST API.

const LATEST_LIMIT = 3;
const RELATED_LIMIT = 2;

// Where a post lives: its type decides the page, its slug the address.
export type PostAddress = { type: PostType; slug: string };

function getSlugs(post: Post): Record<AppLocale, string> {
  return { tr: post.translations.tr.slug, en: post.translations.en.slug };
}

// Picks one language out of a stored post.
function localize(post: Post, locale: AppLocale): LocalizedPost {
  const { translations, ...sharedFields } = post;
  const translation = translations[locale];

  return {
    ...sharedFields,
    ...translation,
    slugs: getSlugs(post),
    readingMinutes: getReadingMinutes(translation.body),
  };
}

// Newest first. ISO dates ("2026-12-04") sort correctly as plain text.
function getSortedPosts(): Post[] {
  return [...MOCK_POSTS].sort((first, second) =>
    second.publishedAt.localeCompare(first.publishedAt),
  );
}

// Every post, or only one type ("blog" | "news"), newest first.
export async function getPosts(locale: AppLocale, type?: PostType): Promise<LocalizedPost[]> {
  const posts = getSortedPosts().filter((post) => !type || post.type === type);

  return posts.map((post) => localize(post, locale));
}

export async function getLatestPosts(
  locale: AppLocale,
  limit = LATEST_LIMIT,
): Promise<LocalizedPost[]> {
  const posts = await getPosts(locale);

  return posts.slice(0, limit);
}

// Finds a post by its address in the given language. null = no such page.
// A blog slug under /haberler is not found here; findPostAddress sends it to the right page.
export async function getPost(
  locale: AppLocale,
  type: PostType,
  slug: string,
): Promise<LocalizedPost | null> {
  const post = MOCK_POSTS.find(
    (item) => item.type === type && item.translations[locale].slug === slug,
  );

  return post ? localize(post, locale) : null;
}

// For wrong addresses: a slug from the other language (/en/blog/monolitten-...)
// or under the wrong type. Returns the post's real address in `locale`, or null.
export async function findPostAddress(
  locale: AppLocale,
  slug: string,
): Promise<PostAddress | null> {
  const post = MOCK_POSTS.find((item) =>
    LOCALES.some((anyLocale) => item.translations[anyLocale].slug === slug),
  );

  return post ? { type: post.type, slug: post.translations[locale].slug } : null;
}

// "Other posts" under an article: the newest posts except the current one.
export async function getRelatedPosts(
  locale: AppLocale,
  currentId: string,
  limit = RELATED_LIMIT,
): Promise<LocalizedPost[]> {
  const posts = await getPosts(locale);

  return posts.filter((post) => post.id !== currentId).slice(0, limit);
}

// Every slug in every language, for building the article pages ahead of time.
export async function getAllPostSlugs(): Promise<string[]> {
  const slugs = MOCK_POSTS.flatMap((post) =>
    LOCALES.map((locale) => post.translations[locale].slug),
  );

  return [...new Set(slugs)];
}
