import { useTranslations } from "next-intl";

import { Container } from "@/components/ui/Container";
import { Link } from "@/lib/i18n/navigation";

import type { LocalizedProject } from "../types";
import styles from "./NextProject.module.css";

type NextProjectProps = {
  project: LocalizedProject;
};

// A large link at the bottom of a project page that leads to the next one,
// so the visitor can keep browsing without going back to the list.
export function NextProject({ project }: NextProjectProps) {
  const t = useTranslations("projects.next");

  return (
    <nav className={styles.section} aria-label={t("label")}>
      <Container>
        <Link
          href={{ pathname: "/projects/[slug]", params: { slug: project.slug } }}
          className={styles.link}
        >
          <span className="eyebrow">{t("label")}</span>
          <span className={`h1 ${styles.title}`}>
            {project.title}
            <span className={styles.arrow} aria-hidden="true">
              →
            </span>
          </span>
          <span className="lead muted">{project.headline}</span>
        </Link>
      </Container>
    </nav>
  );
}
