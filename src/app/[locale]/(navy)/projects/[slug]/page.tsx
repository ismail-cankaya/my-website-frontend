import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";

import { getAllProjectSlugs, getNextProject, getProject } from "@/features/projects/api";
import { NextProject } from "@/features/projects/components/NextProject";
import { ProjectHeader } from "@/features/projects/components/ProjectHeader";
import { ProjectResults } from "@/features/projects/components/ProjectResults";
import { ProjectStory } from "@/features/projects/components/ProjectStory";
import { ProjectVisual } from "@/features/projects/components/ProjectVisual";
import { redirect } from "@/lib/i18n/navigation";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";
import { toSlugParams } from "@/lib/static-params";

type ProjectPageProps = PageProps<"/[locale]/projects/[slug]">;

// Every part of this page depends on the slug, so there is no shared shell to show early.
// The page may wait for its own render on navigation; it is prerendered, so that is quick.
export const instant = false;

// Build every project page ahead of time, under both languages:
// /tr/projeler/gorev-takibi is the real page, /tr/projeler/task-tracker only redirects to it.
// A redirect decided at build time is sent as a real HTTP 307; decided at request time,
// it would arrive inside an already started 200 response (Cache Components streaming).
// Projects published after the build get their page on the first visit (and keep it).
export async function generateStaticParams() {
  return toSlugParams(await getAllProjectSlugs());
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const project = await getProject(locale, slug);

  if (!project) return {};

  return buildPageMetadata({
    locale,
    title: project.title,
    description: project.summary,
    image: project.image,
    hrefFor: (language) => ({
      pathname: "/projects/[slug]",
      params: { slug: project.slugs[language] },
    }),
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const locale = await getLocale();
  const project = await getProject(locale, slug);

  if (!project) notFound();

  // The language switch keeps the slug (/en/projects/gorev-takibi): the API still
  // finds the project, in this language. Send the visitor to this language's address.
  if (project.slug !== slug) {
    redirect({ href: { pathname: "/projects/[slug]", params: { slug: project.slug } }, locale });
  }

  const nextProject = await getNextProject(locale, project.id);

  return (
    <>
      <ProjectHeader project={project} />
      <ProjectVisual project={project} />
      <ProjectStory project={project} />
      <ProjectResults project={project} />
      {nextProject && <NextProject project={nextProject} />}
    </>
  );
}
