import { getLocale, getTranslations } from "next-intl/server";

import { FilmStrip, type FilmStripItem } from "@/components/motion/FilmStrip";
import { WordHighlight } from "@/components/motion/WordHighlight";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { getProjects } from "@/features/projects/api";
import { ProjectTile } from "@/features/projects/components/ProjectTile";

import styles from "./Statement.module.css";

// How we work, next to what we built: while the visitor scrolls, the paragraph lights up
// word by word and the project screens flow past on the right.
export async function Statement() {
  const locale = await getLocale();
  const t = await getTranslations("home");
  const projects = await getProjects(locale);

  const years = projects.map((project) => project.year);
  const items: FilmStripItem[] = projects.map((project) => ({
    id: project.id,
    tile: <ProjectTile project={project} />,
  }));

  return (
    <section className={styles.statement}>
      <FilmStrip
        sideLabel={t("statementSection.side", { from: Math.min(...years), to: Math.max(...years) })}
        listLabel={t("statementSection.projectsLabel")}
        items={items}
      >
        <p className="eyebrow muted">{t("statementSection.eyebrow")}</p>
        <WordHighlight text={t("statement")} className={styles.text} />
        <ArrowLink href="/projects">{t("statementSection.action")}</ArrowLink>
      </FilmStrip>
    </section>
  );
}
