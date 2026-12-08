import { LOCALES, type AppLocale } from "@/lib/i18n/routing";

import { MOCK_PROJECTS } from "./mock-data";
import type { LocalizedProject, Project } from "./types";

// Facade: the only door to project data. Components call these functions and
// never know where the data comes from. Today: mock-data.ts. Phase 7: the REST API.
// Every function is async already, so nothing changes for callers when real requests arrive.

const FEATURED_LIMIT = 3;

function getSlugs(project: Project): Record<AppLocale, string> {
  return { tr: project.translations.tr.slug, en: project.translations.en.slug };
}

// Picks one language out of a stored project.
function localize(project: Project, locale: AppLocale): LocalizedProject {
  const { translations, ...sharedFields } = project;

  return { ...sharedFields, ...translations[locale], slugs: getSlugs(project) };
}

function getSortedProjects(): Project[] {
  return [...MOCK_PROJECTS].sort((first, second) => first.order - second.order);
}

export async function getProjects(locale: AppLocale): Promise<LocalizedProject[]> {
  return getSortedProjects().map((project) => localize(project, locale));
}

export async function getFeaturedProjects(
  locale: AppLocale,
  limit = FEATURED_LIMIT,
): Promise<LocalizedProject[]> {
  const projects = await getProjects(locale);

  return projects.filter((project) => project.isFeatured).slice(0, limit);
}

// Finds a project by its address in the given language. null = no such page.
export async function getProject(
  locale: AppLocale,
  slug: string,
): Promise<LocalizedProject | null> {
  const project = MOCK_PROJECTS.find((item) => item.translations[locale].slug === slug);

  return project ? localize(project, locale) : null;
}

// For the language switch: /en/projects/gorev-takibi carries a Turkish slug.
// Returns the same project's slug in `locale` ("task-tracker"), or null if no language knows it.
export async function findLocalizedSlug(locale: AppLocale, slug: string): Promise<string | null> {
  const project = MOCK_PROJECTS.find((item) =>
    LOCALES.some((anyLocale) => item.translations[anyLocale].slug === slug),
  );

  return project ? project.translations[locale].slug : null;
}

// The project after this one; after the last project it starts again from the first.
export async function getNextProject(
  locale: AppLocale,
  currentId: string,
): Promise<LocalizedProject> {
  const projects = await getProjects(locale);
  const currentIndex = projects.findIndex((project) => project.id === currentId);
  const nextIndex = (currentIndex + 1) % projects.length;

  return projects[nextIndex];
}

// Every address of every project, for building the pages ahead of time.
export async function getProjectSlugs(locale: AppLocale): Promise<string[]> {
  return getSortedProjects().map((project) => project.translations[locale].slug);
}
