import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound, redirect } from "next/navigation";
import { cache, Suspense } from "react";

import { ApiError } from "@/lib/api-client";
import { getLoginPath } from "@/features/admin/adminGate";
import { ProjectEditor } from "@/features/admin/components/ProjectEditor";
import { getDisplayTitle } from "@/features/admin/display";
import { getAdminProject } from "@/features/admin/serverApi";
import type { AdminProject } from "@/features/admin/types";

type EditProjectPageProps = PageProps<"/admin/projects/[id]">;

// cache: the title (generateMetadata) and the form read the draft once per request.
const readProject = cache(getAdminProject);

// Reads the draft; an ended session sends the admin to sign in and back here.
async function loadProject(id: string): Promise<AdminProject> {
  const path = `/admin/projects/${id}`;

  try {
    const project = await readProject(id);
    if (!project) notFound();
    return project;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) redirect(getLoginPath(path));
    throw error;
  }
}

export async function generateMetadata({ params }: EditProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const t = await getTranslations("admin.projects");
  const project = await readProject(id).catch(() => null);
  if (!project) return { title: t("title") };

  const { tr, en } = project.content.translations;
  return { title: getDisplayTitle({ tr: tr.title, en: en.title }, t("untitled")) };
}

async function EditProjectContent({ params }: EditProjectPageProps) {
  const { id } = await params;
  const project = await loadProject(id);

  // key: when the server sends a newer version, the form starts over from it.
  return <ProjectEditor key={project.version} project={project} now={new Date().toISOString()} />;
}

// /admin/projects/<id>: one project's form.
export default function EditProjectPage(props: EditProjectPageProps) {
  return (
    <Suspense>
      <EditProjectContent {...props} />
    </Suspense>
  );
}
