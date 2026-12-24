import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

import { ProjectList } from "@/features/projects/components/ProjectList";
import { ProjectsIntro } from "@/features/projects/components/ProjectsIntro";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("projects");

  return buildPageMetadata({
    locale,
    title: t("metaTitle"),
    description: t("metaDescription"),
    hrefFor: () => "/projects",
  });
}

// /tr/projeler and /en/projects
export default function ProjectsPage() {
  return (
    <>
      <ProjectsIntro />
      <ProjectList />
    </>
  );
}
