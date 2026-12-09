import { useTranslations } from "next-intl";

import { FadeIn } from "@/components/motion/FadeIn";
import { LineReveal } from "@/components/motion/LineReveal";
import { Container } from "@/components/ui/Container";

import type { PostType } from "../types";
import styles from "./PostsIntro.module.css";

type PostsIntroProps = {
  type: PostType;
};

// The heading of the blog and news list pages. Same opening motion as the home hero.
export function PostsIntro({ type }: PostsIntroProps) {
  const t = useTranslations(`posts.${type}`);

  const titleLines = [t("titleLines.first"), t("titleLines.second")];

  return (
    <header className={styles.intro}>
      <Container>
        <FadeIn>
          <p className="eyebrow">{t("eyebrow")}</p>
        </FadeIn>
        <LineReveal lines={titleLines} className={`display ${styles.title}`} />
        <FadeIn delay={500}>
          <p className={`lead muted ${styles.lead}`}>{t("lead")}</p>
        </FadeIn>
      </Container>
    </header>
  );
}
