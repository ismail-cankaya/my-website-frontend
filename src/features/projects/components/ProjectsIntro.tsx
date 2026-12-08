import { useTranslations } from "next-intl";

import { FadeIn } from "@/components/motion/FadeIn";
import { LineReveal } from "@/components/motion/LineReveal";
import { Container } from "@/components/ui/Container";

import styles from "./ProjectsIntro.module.css";

// The heading of the project list page. Same opening motion as the home hero.
export function ProjectsIntro() {
  const t = useTranslations("projects");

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
