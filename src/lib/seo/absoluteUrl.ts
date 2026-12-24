import { siteConfig } from "@/config/site";

/** "/tr/blog" → "https://example.com/tr/blog", for places where a path is not enough. */
export function absoluteUrl(path: string): string {
  return new URL(path, siteConfig.url).toString();
}
