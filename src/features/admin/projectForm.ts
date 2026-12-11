import type { AppLocale } from "@/lib/i18n/routing";

import { suggestSlug } from "./draftForm";
import { PROJECT_LIMITS, type ProjectDraftContent, type ProjectTextField } from "./types";

// Pure functions that return a changed copy of the form's content.
// The editor keeps the content in one useState and passes it through these.

export function updateTranslation(
  content: ProjectDraftContent,
  locale: AppLocale,
  field: ProjectTextField,
  value: string,
): ProjectDraftContent {
  const translation = content.translations[locale];
  const updated = { ...translation, [field]: value };

  if (field === "title") {
    updated.slug = suggestSlug({
      previousTitle: translation.title,
      title: value,
      slug: translation.slug,
    });
  }

  return { ...content, translations: { ...content.translations, [locale]: updated } };
}

export function addMetric(content: ProjectDraftContent): ProjectDraftContent {
  if (content.metrics.length >= PROJECT_LIMITS.metrics) return content;

  const metric = {
    value: null,
    format: "number" as const,
    decimals: null,
    label: { tr: "", en: "" },
  };
  return { ...content, metrics: [...content.metrics, metric] };
}

export function removeMetric(content: ProjectDraftContent, index: number): ProjectDraftContent {
  return { ...content, metrics: content.metrics.filter((_, position) => position !== index) };
}

export function moveMetric(
  content: ProjectDraftContent,
  index: number,
  direction: -1 | 1,
): ProjectDraftContent {
  const target = index + direction;
  if (target < 0 || target >= content.metrics.length) return content;

  const metrics = [...content.metrics];
  [metrics[index], metrics[target]] = [metrics[target], metrics[index]];
  return { ...content, metrics };
}
