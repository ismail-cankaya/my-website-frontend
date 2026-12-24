import { useTranslations } from "next-intl";

import { ContentVisual } from "@/components/ui/ContentVisual";
import { Link } from "@/lib/i18n/navigation";

import type { LocalizedProject } from "../types";
import styles from "./ProjectCard.module.css";

type ProjectCardProps = {
  project: LocalizedProject;
  // h3 under a section title (home), h2 directly under the page title (project list).
  headingLevel?: "h2" | "h3";
};

// The whole card is one link to the project page. On hover it lifts and its picture zooms in.
export function ProjectCard({ project, headingLevel = "h3" }: ProjectCardProps) {
  const t = useTranslations("projects");
  const Heading = headingLevel;

  return (
    <Link
      href={{ pathname: "/projects/[slug]", params: { slug: project.slug } }}
      className={styles.card}
    >
      <div className={styles.visual}>
        <ContentVisual
          image={project.image}
          drawing={project.visual}
          size="small"
          className={styles.mock}
        />
      </div>
      <div className={styles.body}>
        <p className="eyebrow muted">{project.category}</p>
        <Heading className="h4">{project.title}</Heading>
        <p className="small muted">{project.summary}</p>
        <span className={styles.action}>
          {t("cardAction")}
          <span className={styles.arrow} aria-hidden="true">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
