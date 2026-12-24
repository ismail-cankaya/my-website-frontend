import { cacheLife, cacheTag } from "next/cache";

import { requestJson } from "@/lib/api-client";
import { CONTENT_TAGS } from "@/lib/content-cache";
import { LOCALES, type AppLocale } from "@/lib/i18n/routing";
import { isMissing, publicApiUrl } from "@/lib/public-api";

import type { LocalizedProject } from "./types";

// Facade: the only door to project data. Components call these functions and
// never know where the data comes from: the API's public project endpoints.
// Answers are cached for an hour at most; publishing in the admin panel empties
// the cache at once (tag "projects", see lib/content-cache.ts).

const FEATURED_LIMIT = 3;

/** Every published project in one language, in the order the admin set. */
export async function getProjects(locale: AppLocale): Promise<LocalizedProject[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAGS.projects);

  return requestJson<LocalizedProject[]>(publicApiUrl("/projects", { locale }));
}

export async function getFeaturedProjects(
  locale: AppLocale,
  limit = FEATURED_LIMIT,
): Promise<LocalizedProject[]> {
  const projects = await getProjects(locale);

  return projects.filter((project) => project.isFeatured).slice(0, limit);
}

/**
 * A project by its address, or null when there is no such project.
 * The slug may come from any language (the language switch keeps it:
 * /en/projects/gorev-takibi). The project still comes back in `locale`, so its
 * `slug` differs from the one asked for: the page then redirects to it.
 */
export async function getProject(
  locale: AppLocale,
  slug: string,
): Promise<LocalizedProject | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAGS.projects);

  try {
    const path = `/projects/${encodeURIComponent(slug)}`;
    return await requestJson<LocalizedProject>(publicApiUrl(path, { locale }));
  } catch (error) {
    if (isMissing(error)) return null;
    throw error;
  }
}

// The project after this one; after the last project it starts again from the first.
// null when this is the only project.
export async function getNextProject(
  locale: AppLocale,
  currentId: string,
): Promise<LocalizedProject | null> {
  const projects = await getProjects(locale);
  if (projects.length < 2) return null;

  const currentIndex = projects.findIndex((project) => project.id === currentId);
  const nextIndex = (currentIndex + 1) % projects.length;

  return projects[nextIndex];
}

// Every address of every project in every language, for building the pages ahead of time.
export async function getAllProjectSlugs(): Promise<string[]> {
  const projects = await getProjects(LOCALES[0]);

  return projects.flatMap((project) => LOCALES.map((locale) => project.slugs[locale]));
}
