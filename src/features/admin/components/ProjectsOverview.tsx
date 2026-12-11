import { useTranslations } from "next-intl";

import type { AdminProjectSummary } from "../types";
import { NewProjectButton } from "./NewProjectButton";
import { ProjectList } from "./ProjectList";
import styles from "./ProjectsOverview.module.css";

type ProjectsOverviewProps = {
  projects: AdminProjectSummary[];
  now: string;
};

// The project list page: title and "Yeni proje" on top, the list (or an empty note) below.
export function ProjectsOverview({ projects, now }: ProjectsOverviewProps) {
  const t = useTranslations("admin.projects");

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>{t("title")}</h1>
        <NewProjectButton />
      </header>
      {projects.length > 0 ? (
        <ProjectList projects={projects} now={now} />
      ) : (
        <p className={styles.empty}>{t("empty")}</p>
      )}
    </div>
  );
}
