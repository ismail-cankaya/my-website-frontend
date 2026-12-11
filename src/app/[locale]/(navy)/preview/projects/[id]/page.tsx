import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound, redirect } from "next/navigation";
import { cache, Suspense } from "react";

import { getLoginPath } from "@/features/admin/adminGate";
import { PreviewBanner } from "@/features/admin/components/PreviewBanner";
import { toPreviewProject } from "@/features/admin/draftToSite";
import { getAdminProject } from "@/features/admin/serverApi";
import type { AdminProject } from "@/features/admin/types";
import { ProjectHeader } from "@/features/projects/components/ProjectHeader";
import { ProjectResults } from "@/features/projects/components/ProjectResults";
import { ProjectStory } from "@/features/projects/components/ProjectStory";
import { ProjectVisual } from "@/features/projects/components/ProjectVisual";
import { ApiError } from "@/lib/api-client";
import { isAppLocale } from "@/lib/i18n/routing";

type PreviewPageProps = PageProps<"/[locale]/preview/projects/[id]">;

// Every preview is drawn per request for a signed-in admin; there is no
// shell to prerender. The header's language switch reads the address (usePathname),
// which is only known at request time, so this route is allowed to block.
export const instant = false;

// The title (generateMetadata) and the page read the draft once per request.
const readProject = cache(getAdminProject);

async function loadDraft(id: string, locale: string): Promise<AdminProject> {
  try {
    const project = await readProject(id);
    if (!project) notFound();
    return project;
  } catch (error) {
    // The session ended: sign in, then come back to this very preview.
    if (error instanceof ApiError && error.status === 401) {
      redirect(getLoginPath(`/${locale}/preview/projects/${id}`));
    }
    throw error;
  }
}

export async function generateMetadata({ params }: PreviewPageProps): Promise<Metadata> {
  const { id } = await params;
  const locale = await getLocale();
  const t = await getTranslations("preview");
  const project = await readProject(id).catch(() => null);
  const title = isAppLocale(locale) && project?.content.translations[locale].title;

  return {
    title: title || t("untitled"),
    // A draft must never reach search results.
    robots: { index: false, follow: false },
  };
}

async function PreviewContent({ params }: PreviewPageProps) {
  const { id } = await params;
  const locale = await getLocale();
  if (!isAppLocale(locale)) notFound();

  const draft = await loadDraft(id, locale);
  const project = toPreviewProject({ id, content: draft.content, locale });

  return (
    <>
      <PreviewBanner editorPath={`/admin/projects/${id}`} panel="sand" />
      <ProjectHeader project={project} />
      <ProjectVisual project={project} />
      <ProjectStory project={project} />
      <ProjectResults project={project} />
    </>
  );
}

// /{tr|en}/preview/projects/<id>: the draft (not the published version) drawn
// with the site's own project components, for signed-in admins only (proxy.ts).
export default function ProjectPreviewPage(props: PreviewPageProps) {
  return (
    <Suspense>
      <PreviewContent {...props} />
    </Suspense>
  );
}
