import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { ProjectsOverview } from "@/features/admin/components/ProjectsOverview";
import { getAdminProjects } from "@/features/admin/serverApi";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("admin.projects");
  return { title: t("title") };
}

async function ProjectsContent() {
  const projects = await getAdminProjects();
  return <ProjectsOverview projects={projects} now={new Date().toISOString()} />;
}

// /admin/projects: every project, drafts included, in site order.
export default function AdminProjectsPage() {
  return (
    <Suspense>
      <ProjectsContent />
    </Suspense>
  );
}
