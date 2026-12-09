import { useTranslations } from "next-intl";

import { FadeIn } from "@/components/motion/FadeIn";
import { LineReveal } from "@/components/motion/LineReveal";
import { Container } from "@/components/ui/Container";

import styles from "./AboutIntro.module.css";

// The first screen of the about page: label, two-line title, short introduction.
export function AboutIntro() {
  const t = useTranslations("about");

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
