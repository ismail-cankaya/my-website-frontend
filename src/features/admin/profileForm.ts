import type { AdminProfileContent, ProfileSkillGroup, ProfileTimelineEntry } from "./types";

// Pure helpers for the profile form's lists (skill groups, timeline).

export function replaceAt<T>(items: T[], index: number, changes: Partial<T>): T[] {
  return items.map((item, position) => (position === index ? { ...item, ...changes } : item));
}

export function removeAt<T>(items: T[], index: number): T[] {
  return items.filter((_, position) => position !== index);
}

/** Moves one item a place up (-1) or down (1); at either end nothing changes. */
export function moveItem<T>(items: T[], index: number, step: -1 | 1): T[] {
  const target = index + step;
  if (target < 0 || target >= items.length) return items;

  const moved = [...items];
  [moved[index], moved[target]] = [moved[target], moved[index]];
  return moved;
}

export function emptySkillGroup(): ProfileSkillGroup {
  return { title: { tr: "", en: "" }, items: [] };
}

export function emptyTimelineEntry(): ProfileTimelineEntry {
  return {
    kind: "work",
    startYear: null,
    endYear: null,
    url: "",
    title: { tr: "", en: "" },
    place: { tr: "", en: "" },
    description: { tr: "", en: "" },
  };
}

export function updateProfileTranslation(
  content: AdminProfileContent,
  locale: keyof AdminProfileContent["translations"],
  changes: Partial<AdminProfileContent["translations"]["tr"]>,
): AdminProfileContent {
  const translation = { ...content.translations[locale], ...changes };
  return { ...content, translations: { ...content.translations, [locale]: translation } };
}
