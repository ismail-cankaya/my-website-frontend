import type { PostSummary } from "./types";

// Searching and filtering the blog list in the browser. Letters are compared
// by the page's language: in Turkish "I" is the capital of "ı", not of "i".

export type PostFilter = { query: string; tag: string };

export function isFiltering({ query, tag }: PostFilter): boolean {
  return query.trim() !== "" || tag !== "";
}

function matchesQuery(post: PostSummary, words: string[], locale: string): boolean {
  const text = [post.title, post.excerpt, ...post.tags].join(" ").toLocaleLowerCase(locale);
  return words.every((word) => text.includes(word));
}

function matchesTag(post: PostSummary, tag: string, locale: string): boolean {
  const wanted = tag.toLocaleLowerCase(locale);
  return post.tags.some((name) => name.toLocaleLowerCase(locale) === wanted);
}

/** Posts that have the tag and contain every word of the query (title, excerpt, tags). */
export function filterPosts(
  posts: PostSummary[],
  { query, tag }: PostFilter,
  locale: string,
): PostSummary[] {
  const words = query.toLocaleLowerCase(locale).split(/\s+/).filter(Boolean);

  return posts.filter(
    (post) => matchesQuery(post, words, locale) && (tag === "" || matchesTag(post, tag, locale)),
  );
}

/** Every tag once, in alphabetical order. */
export function getAllTags(posts: PostSummary[], locale: string): string[] {
  const tags = new Map<string, string>();
  for (const name of posts.flatMap((post) => post.tags)) {
    const key = name.toLocaleLowerCase(locale);
    if (!tags.has(key)) tags.set(key, name);
  }
  return [...tags.values()].sort((a, b) => a.localeCompare(b, locale));
}
