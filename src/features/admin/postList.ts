import type { PageMeta } from "@/lib/api-client";

import type { DraftStatus, PostType } from "./types";

// The post lists' addresses (Phase 6 design, "Yazı listesi"): blog posts and news
// are separate menu sections, /admin/blog and /admin/news, each with a status
// filter and pages: /admin/news?status=draft&page=2. A post's form is /admin/posts/<id>.

export const POST_FORM_PATH = "/admin/posts";

const LIST_PATHS: Record<PostType, string> = {
  blog: "/admin/blog",
  news: "/admin/news",
};

export const DRAFT_STATUSES: readonly DraftStatus[] = ["draft", "published", "unpublished"];

export type PostsQuery = { status?: DraftStatus; page: number };

type SearchValue = string | string[] | undefined;

/** The list a post of this type belongs to. */
export function getPostListPath(type: PostType): string {
  return LIST_PATHS[type];
}

/** A post's form. */
export function getPostFormPath(id: string): string {
  return `${POST_FORM_PATH}/${id}`;
}

function firstValue(value: SearchValue): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function toStatus(value: SearchValue): DraftStatus | undefined {
  const text = firstValue(value);
  return DRAFT_STATUSES.find((status) => status === text);
}

// "2" → 2; anything else ("0", "-1", "abc", "1.5") → 1.
function toPage(value: SearchValue): number {
  const page = Number(firstValue(value));
  return Number.isInteger(page) && page >= 1 ? page : 1;
}

/** Reads the status filter and page from the address; unknown values fall back to all / page 1. */
export function parsePostsQuery(searchParams: Record<string, SearchValue>): PostsQuery {
  return { status: toStatus(searchParams.status), page: toPage(searchParams.page) };
}

/** A list's address for a filter and page; page 1 and "all" are left out. */
export function getPostsHref(type: PostType, { status, page }: PostsQuery): string {
  const query = new URLSearchParams();
  if (status) query.set("status", status);
  if (page > 1) query.set("page", String(page));

  const search = query.toString();
  const path = getPostListPath(type);
  return search ? `${path}?${search}` : path;
}

/** How many pages the list has; at least one, so an empty list still shows "1 / 1". */
export function getPageCount({ total, pageSize }: PageMeta): number {
  return Math.max(1, Math.ceil(total / pageSize));
}
