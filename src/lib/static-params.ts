// Cache Components refuses an empty generateStaticParams (build error
// "empty-generate-static-params"). Before any content is published (a first
// deploy) one placeholder slug keeps the build going; its page is a 404.
export const PLACEHOLDER_SLUG = "_";

/** Every slug once, as route params; the placeholder when there is none. */
export function toSlugParams(slugs: string[]): { slug: string }[] {
  const unique = [...new Set(slugs)];
  const list = unique.length > 0 ? unique : [PLACEHOLDER_SLUG];
  return list.map((slug) => ({ slug }));
}
