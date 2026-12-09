import type { PostType } from "./types";

// Which page shows which post type. Kept in one place so links, redirects
// and hreflang never disagree about a post's address.

export const POST_LIST_PATHNAMES = {
  blog: "/blog",
  news: "/news",
} as const satisfies Record<PostType, string>;

// The address of one post: /tr/blog/<slug> or /tr/haberler/<slug>.
// A switch (instead of a lookup table) lets TypeScript check each address on its own.
export function getPostHref(type: PostType, slug: string) {
  switch (type) {
    case "blog":
      return { pathname: "/blog/[slug]", params: { slug } } as const;
    case "news":
      return { pathname: "/news/[slug]", params: { slug } } as const;
  }
}
