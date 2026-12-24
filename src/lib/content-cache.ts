// The cache tags of the site's content. The site's data functions tag what they
// cache with these (features/projects/api.ts, features/posts/api.ts, features/profile/api.ts); after a change
// in the admin panel the tag is revalidated (app/admin/site-content/route.ts).

export const CONTENT_TAGS = {
  projects: "projects",
  posts: "posts",
  profile: "profile",
} as const;

export type ContentKind = keyof typeof CONTENT_TAGS;

export function isContentKind(value: unknown): value is ContentKind {
  return typeof value === "string" && value in CONTENT_TAGS;
}
