import { PanelGrow } from "@/components/motion/PanelGrow";
import { ScaleOnScroll } from "@/components/motion/ScaleOnScroll";
import { Panel } from "@/components/ui/Panel";
import { ContentVisual } from "@/components/ui/ContentVisual";

import type { LocalizedProject } from "../types";
import styles from "./ProjectVisual.module.css";

type ProjectVisualProps = {
  project: LocalizedProject;
};

// The big product picture under the header: a raised panel that widens,
// with a screen inside that grows as it scrolls into view.
export function ProjectVisual({ project }: ProjectVisualProps) {
  return (
    <PanelGrow>
      <Panel tone="raised" className={styles.panel}>
        <ScaleOnScroll className={styles.frame}>
          <ContentVisual image={project.image} alt={project.imageAlt} drawing={project.visual} />
        </ScaleOnScroll>
      </Panel>
    </PanelGrow>
  );
}
