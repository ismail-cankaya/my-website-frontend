import { Reveal } from "@/components/motion/Reveal";

import type { LocalizedProject } from "../types";
import { ProjectCard } from "./ProjectCard";
import styles from "./ProjectGrid.module.css";

type ProjectGridProps = {
  projects: LocalizedProject[];
  label: string;
  headingLevel?: "h2" | "h3";
};

// Project cards in a grid: 3 columns on desktop, 2 on tablets, 1 on phones.
// Cards fade in one after another (80ms apart) as they scroll into view.
export function ProjectGrid({ projects, label, headingLevel }: ProjectGridProps) {
  return (
    <ul className={styles.grid} aria-label={label}>
      {projects.map((project, index) => (
        <li key={project.id}>
          <Reveal index={index} className={styles.item}>
            <ProjectCard project={project} headingLevel={headingLevel} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
