import type { AppLocale } from "@/lib/i18n/routing";

// Builds the RSS 2.0 feed as text.

export type FeedItem = {
  title: string;
  // Full address.
  link: string;
  description: string;
  // ISO date.
  publishedAt: string;
  tags: string[];
};

type Feed = {
  title: string;
  description: string;
  locale: AppLocale;
  // Full addresses of the list page and of the feed itself.
  link: string;
  feedLink: string;
  items: FeedItem[];
};

const XML_ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
};

function escapeXml(text: string): string {
  return text.replace(/[&<>"']/g, (character) => XML_ENTITIES[character]);
}

function toItem(item: FeedItem): string {
  const categories = item.tags.map((tag) => `<category>${escapeXml(tag)}</category>`);

  return [
    "<item>",
    `<title>${escapeXml(item.title)}</title>`,
    `<link>${escapeXml(item.link)}</link>`,
    `<guid>${escapeXml(item.link)}</guid>`,
    `<pubDate>${new Date(item.publishedAt).toUTCString()}</pubDate>`,
    `<description>${escapeXml(item.description)}</description>`,
    ...categories,
    "</item>",
  ].join("\n");
}

export function buildRss(feed: Feed): string {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "<channel>",
    `<title>${escapeXml(feed.title)}</title>`,
    `<link>${escapeXml(feed.link)}</link>`,
    `<atom:link href="${escapeXml(feed.feedLink)}" rel="self" type="application/rss+xml"/>`,
    `<description>${escapeXml(feed.description)}</description>`,
    `<language>${feed.locale}</language>`,
    ...feed.items.map(toItem),
    "</channel>",
    "</rss>",
    "",
  ].join("\n");
}
