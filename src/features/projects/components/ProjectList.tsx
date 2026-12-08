import { getLocale, getTranslations } from "next-intl/server";

import { Container } from "@/components/ui/Container";

import { getProjects } from "../api";
import { ProjectGrid } from "./ProjectGrid";
import styles from "./ProjectList.module.css";

// The project list page body: every project as a card, in display order.
export async function ProjectList() {
  const locale = await getLocale();
  const t = await getTranslations("projects");
  const projects = await getProjects(locale);

  return (
    <section className={styles.section}>
      <Container>
        <ProjectGrid projects={projects} label={t("listLabel")} headingLevel="h2" />
      </Container>
    </section>
  );
}
