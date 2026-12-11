// The cache tags of the site's content. The site's data functions tag what they
// cache with these (features/projects/api.ts, features/posts/api.ts); after a change
// in the admin panel the tag is revalidated (app/admin/site-content/route.ts).

export const CONTENT_TAGS = {
  projects: "projects",
  posts: "posts",
} as const;

export type ContentKind = keyof typeof CONTENT_TAGS;

export function isContentKind(value: unknown): value is ContentKind {
  return value === "projects" || value === "posts";
}
