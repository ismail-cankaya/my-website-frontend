import type { AppLocale } from "@/lib/i18n/routing";

import { suggestSlug } from "./draftForm";
import type { PostDraftContent, PostDraftTranslation } from "./types";

/**
 * Changes some fields of one language and returns a new content (the form's
 * content is never changed in place). A new title also suggests the address,
 * until the admin writes their own (suggestSlug).
 */
export function updatePostTranslation(
  content: PostDraftContent,
  locale: AppLocale,
  changes: Partial<PostDraftTranslation>,
): PostDraftContent {
  const translation = content.translations[locale];
  const updated = { ...translation, ...changes };

  if (changes.title !== undefined) {
    updated.slug = suggestSlug({
      previousTitle: translation.title,
      title: changes.title,
      slug: translation.slug,
    });
  }

  return { ...content, translations: { ...content.translations, [locale]: updated } };
}
