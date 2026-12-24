import { ContentVisual } from "@/components/ui/ContentVisual";
import { Link } from "@/lib/i18n/navigation";

import type { LocalizedProject } from "../types";
import styles from "./ProjectTile.module.css";

type ProjectTileProps = {
  project: LocalizedProject;
};

// A tall product screen with the project's name under it; the whole tile links to the project page.
// Smaller than ProjectCard: no summary, made to be seen in passing (home page film strip).
export function ProjectTile({ project }: ProjectTileProps) {
  return (
    <Link
      href={{ pathname: "/projects/[slug]", params: { slug: project.slug } }}
      className={styles.tile}
    >
      <div className={styles.visual}>
        <ContentVisual image={project.image} drawing={project.visual} size="fill" />
      </div>
      <p className={styles.caption}>
        <span className={styles.title}>{project.title}</span> · {project.category}
      </p>
    </Link>
  );
}
