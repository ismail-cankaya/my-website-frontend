import type { AppLocale } from "@/lib/i18n/routing";

import { slugify } from "./slugify";
import { PROJECT_LIMITS, type ProjectDraftContent, type ProjectTextField } from "./types";

// Pure functions that return a changed copy of the form's content.
// The editor keeps the content in one useState and passes it through these.

type SlugInput = { previousTitle: string; title: string; slug: string };

/**
 * The address follows the title until the admin writes their own:
 * an empty address, or one made from the old title, is replaced.
 */
export function suggestSlug({ previousTitle, title, slug }: SlugInput): string {
  const followsTitle = slug === "" || slug === slugify(previousTitle);
  return followsTitle ? slugify(title) : slug;
}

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

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

function isSameValue(first: Json, second: Json): boolean {
  if (first === second) return true;
  if (typeof first !== "object" || typeof second !== "object" || !first || !second) return false;

  if (Array.isArray(first) || Array.isArray(second)) {
    if (!Array.isArray(first) || !Array.isArray(second) || first.length !== second.length) {
      return false;
    }
    return first.every((item, index) => isSameValue(item, second[index]));
  }

  const keys = Object.keys(first);
  if (keys.length !== Object.keys(second).length) return false;
  return keys.every((key) => key in second && isSameValue(first[key], second[key]));
}

/**
 * True when two contents hold the same values, whatever order their keys are in
 * (the API's answer may list them differently from the form). Tells whether
 * the form has unsaved changes.
 */
export function isSameContent(first: ProjectDraftContent, second: ProjectDraftContent): boolean {
  return isSameValue(first as Json, second as Json);
}
