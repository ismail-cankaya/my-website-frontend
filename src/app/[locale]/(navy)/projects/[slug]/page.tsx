import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";

import {
  findLocalizedSlug,
  getNextProject,
  getProject,
  getProjectSlugs,
} from "@/features/projects/api";
import { NextProject } from "@/features/projects/components/NextProject";
import { ProjectHeader } from "@/features/projects/components/ProjectHeader";
import { ProjectResults } from "@/features/projects/components/ProjectResults";
import { ProjectStory } from "@/features/projects/components/ProjectStory";
import { ProjectVisual } from "@/features/projects/components/ProjectVisual";
import { buildAlternates } from "@/lib/i18n/alternates";
import { redirect } from "@/lib/i18n/navigation";
import { LOCALES } from "@/lib/i18n/routing";

type ProjectPageProps = PageProps<"/[locale]/projects/[slug]">;

// Every part of this page depends on the slug, so there is no shared shell to show early.
// The page may wait for its own render on navigation; it is prerendered, so that is quick.
export const instant = false;

// Build every project page ahead of time, under both languages:
// /tr/projeler/gorev-takibi is the real page, /tr/projeler/task-tracker only redirects to it.
// A redirect decided at build time is sent as a real HTTP 307; decided at request time,
// it would arrive inside an already started 200 response (Cache Components streaming).
export async function generateStaticParams() {
  const slugsPerLocale = await Promise.all(LOCALES.map((locale) => getProjectSlugs(locale)));
  const uniqueSlugs = new Set(slugsPerLocale.flat());

  return [...uniqueSlugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const project = await getProject(locale, slug);

  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: buildAlternates(locale, (language) => ({
      pathname: "/projects/[slug]",
      params: { slug: project.slugs[language] },
    })),
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const locale = await getLocale();
  const project = await getProject(locale, slug);

  if (!project) {
    // The language switch keeps the slug: /en/projects/gorev-takibi.
    // If another language knows this slug, send the visitor to this language's address.
    const localizedSlug = await findLocalizedSlug(locale, slug);
    if (localizedSlug) {
      redirect({ href: { pathname: "/projects/[slug]", params: { slug: localizedSlug } }, locale });
    }
    notFound();
  }

  const nextProject = await getNextProject(locale, project.id);

  return (
    <>
      <ProjectHeader project={project} />
      <ProjectVisual project={project} />
      <ProjectStory project={project} />
      <ProjectResults project={project} />
      <NextProject project={nextProject} />
    </>
  );
}
