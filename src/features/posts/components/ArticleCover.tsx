import { PanelGrow } from "@/components/motion/PanelGrow";
import { Panel } from "@/components/ui/Panel";
import { ContentVisual } from "@/components/ui/ContentVisual";

import type { PostSummary } from "../types";
import styles from "./ArticleCover.module.css";

type ArticleCoverProps = {
  post: PostSummary;
};

// The cover under the article header: a navy panel on the sand page that widens
// as it scrolls into view. The page background itself never changes (decision 005).
export function ArticleCover({ post }: ArticleCoverProps) {
  return (
    <PanelGrow className={styles.wrapper}>
      <Panel tone="navy" className={styles.panel}>
        <ContentVisual
          image={post.image}
          alt={post.imageAlt}
          drawing={post.cover}
          className={styles.mock}
        />
      </Panel>
    </PanelGrow>
  );
}
