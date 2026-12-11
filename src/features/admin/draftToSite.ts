import type { LocalizedProject, ProjectMetric } from "@/features/projects/types";
import type { AppLocale } from "@/lib/i18n/routing";

import type { ProjectDraftContent, ProjectDraftMetric } from "./types";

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
    ...content.translations[locale],
    metrics,
    slugs: { tr: content.translations.tr.slug, en: content.translations.en.slug },
  };
}
