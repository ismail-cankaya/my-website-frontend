import { useTranslations } from "next-intl";

import { FadeIn } from "@/components/motion/FadeIn";
import { LineReveal } from "@/components/motion/LineReveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";

import type { LocalizedProject } from "../types";
import { ProjectFacts } from "./ProjectFacts";
import styles from "./ProjectHeader.module.css";
import { ProjectLinks } from "./ProjectLinks";

type ProjectHeaderProps = {
  project: LocalizedProject;
};

// The first screen of a project page: back link, category, title, summary, links and facts.
// Uses the CSS-only animations, because it is visible before JavaScript loads.
export function ProjectHeader({ project }: ProjectHeaderProps) {
  const t = useTranslations("projects");

  return (
    <header className={styles.header}>
      <Container>
        <FadeIn>
          <ArrowLink href="/projects" direction="back">
            {t("back")}
          </ArrowLink>
          <div className={styles.tag}>
            <Tag>{project.category}</Tag>
          </div>
        </FadeIn>
        <LineReveal lines={[project.title]} className={`display ${styles.title}`} />
        <FadeIn delay={400}>
          <p className={`lead muted ${styles.summary}`}>{project.summary}</p>
          <ProjectLinks links={project.links} />
          <ProjectFacts project={project} />
        </FadeIn>
      </Container>
    </header>
  );
}
