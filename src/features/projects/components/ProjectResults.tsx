import { useLocale, useTranslations } from "next-intl";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatList } from "@/components/ui/StatList";

import type { LocalizedProject } from "../types";
import styles from "./ProjectResults.module.css";

type ProjectResultsProps = {
  project: LocalizedProject;
};

// The measurable outcome of a project as counting numbers.
export function ProjectResults({ project }: ProjectResultsProps) {
  const t = useTranslations("projects.results");
  const locale = useLocale();

  const items = project.metrics.map((metric, index) => ({ id: String(index), ...metric }));

  return (
    <section className={styles.section}>
      <Container>
        <SectionHeading title={t("title")} />
        <StatList items={items} locale={locale} />
      </Container>
    </section>
  );
}
