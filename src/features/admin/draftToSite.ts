import type { LocalizedPost } from "@/features/posts/types";
import { getReadingMinutes } from "@/features/posts/readingTime";
import type { LocalizedProject, ProjectMetric } from "@/features/projects/types";
import type { AppLocale } from "@/lib/i18n/routing";

import type { AdminPost, ProjectDraftContent, ProjectDraftMetric } from "./types";

type PreviewInput = {
  id: string;
  content: ProjectDraftContent;
  locale: AppLocale;
};

function toSiteMetric(metric: ProjectDraftMetric, locale: AppLocale): ProjectMetric | null {
  if (metric.value === null) return null;

  return {
    value: metric.value,
    format: metric.format,
    ...(metric.decimals === null ? {} : { decimals: metric.decimals }),
    label: metric.label[locale],
  };
}

/**
 * A draft in the shape the site's project components expect, for the preview
 * page. A half-written draft must not break the page: no year → this year,
 * no drawing → "dashboard", metrics without a number are left out, empty texts stay empty.
 */
export function toPreviewProject({ id, content, locale }: PreviewInput): LocalizedProject {
  const metrics = content.metrics
    .map((metric) => toSiteMetric(metric, locale))
    .filter((metric) => metric !== null);

  return {
    id,
    year: content.year ?? new Date().getFullYear(),
    technologies: content.technologies,
    isFeatured: content.isFeatured,
    order: 0,
    visual: content.visual ?? "dashboard",
    image: content.image,
    links: content.links,
    ...content.translations[locale],
    metrics,
    slugs: { tr: content.translations.tr.slug, en: content.translations.en.slug },
  };
}

type PostPreviewInput = {
  post: Pick<AdminPost, "id" | "content" | "publishedAt">;
  locale: AppLocale;
  // "2026-12-11": the date a never-published draft shows.
  today: string;
};

/**
 * A post draft in the shape the site's article components expect. A
 * half-written draft must not break the page: never published → today's date,
 * no cover → "dashboard", empty texts stay empty.
 */
export function toPreviewPost({ post, locale, today }: PostPreviewInput): LocalizedPost {
  const { content } = post;
  const translation = content.translations[locale];

  return {
    id: post.id,
    type: content.type,
    publishedAt: post.publishedAt ?? today,
    cover: content.cover ?? "dashboard",
    image: content.image,
    ...translation,
    slugs: { tr: content.translations.tr.slug, en: content.translations.en.slug },
    readingMinutes: getReadingMinutes(translation.body),
  };
}
