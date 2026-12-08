import { useTranslations } from "next-intl";

import { Tag } from "@/components/ui/Tag";

import type { LocalizedProject } from "../types";
import styles from "./ProjectFacts.module.css";

type ProjectFactsProps = {
  project: LocalizedProject;
};

// The project's "ID card": year, platform, our role and technologies, as a description list.
export function ProjectFacts({ project }: ProjectFactsProps) {
  const t = useTranslations("projects.facts");

  return (
    <dl className={styles.facts}>
      <div>
        <dt className="caption muted">{t("year")}</dt>
        <dd>{project.year}</dd>
      </div>
      <div>
        <dt className="caption muted">{t("platform")}</dt>
        <dd>{project.platform}</dd>
      </div>
      <div>
        <dt className="caption muted">{t("role")}</dt>
        <dd>{project.role}</dd>
      </div>
      <div>
        <dt className="caption muted">{t("technologies")}</dt>
        <dd className={styles.tags}>
          {project.technologies.map((technology) => (
            <Tag key={technology}>{technology}</Tag>
          ))}
        </dd>
      </div>
    </dl>
  );
}
