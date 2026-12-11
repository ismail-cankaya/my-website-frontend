import type { PageMeta } from "@/lib/api-client";

import { POST_TYPES, type PostType } from "./types";

// The post list's address: /admin/posts?type=news&page=2 (Phase 6b, Decision 1).

export const POSTS_PATH = "/admin/posts";

export type PostsQuery = { type?: PostType; page: number };

type SearchValue = string | string[] | undefined;

function firstValue(value: SearchValue): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function toPostType(value: SearchValue): PostType | undefined {
  const text = firstValue(value);
  return POST_TYPES.find((type) => type === text);
}

// "2" → 2; anything else ("0", "-1", "abc", "1.5") → 1.
function toPage(value: SearchValue): number {
  const page = Number(firstValue(value));
  return Number.isInteger(page) && page >= 1 ? page : 1;
}

/** Reads the list's filter and page from the address; unknown values fall back to all / page 1. */
export function parsePostsQuery(searchParams: Record<string, SearchValue>): PostsQuery {
  return { type: toPostType(searchParams.type), page: toPage(searchParams.page) };
}

/** The list's address for a filter and page; page 1 and "all" are left out. */
export function getPostsHref({ type, page }: PostsQuery): string {
  const query = new URLSearchParams();
  if (type) query.set("type", type);
  if (page > 1) query.set("page", String(page));

  const search = query.toString();
  return search ? `${POSTS_PATH}?${search}` : POSTS_PATH;
}

/** How many pages the list has; at least one, so an empty list still shows "1 / 1". */
export function getPageCount({ total, pageSize }: PageMeta): number {
  return Math.max(1, Math.ceil(total / pageSize));
}
