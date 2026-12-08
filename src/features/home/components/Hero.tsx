import { getTranslations } from "next-intl/server";

import { FadeIn } from "@/components/motion/FadeIn";
import { HeroParallax } from "@/components/motion/HeroParallax";
import { LineReveal } from "@/components/motion/LineReveal";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

import styles from "./Hero.module.css";

// Wait until the three headline lines have risen before fading in the rest.
const CONTENT_DELAY_MS = 650;

// The first screen. Opens with CSS animations (visible before JavaScript loads);
// once the page scrolls, HeroParallax shrinks and fades the content away.
export async function Hero() {
  const t = await getTranslations("home");

  const titleLines = [t("titleLines.first"), t("titleLines.second"), t("titleLines.third")];

  return (
    <section className={styles.hero}>
      <Container>
        <HeroParallax>
          <FadeIn>
            <p className="eyebrow">{t("eyebrow")}</p>
          </FadeIn>
          <LineReveal lines={titleLines} className={`display ${styles.title}`} />
          <FadeIn delay={CONTENT_DELAY_MS}>
            <p className={`lead muted ${styles.lead}`}>{t("lead")}</p>
            <div className={styles.actions}>
              <ButtonLink href="/projects">{t("primaryAction")}</ButtonLink>
              <ButtonLink href="/contact" variant="ghost">
                {t("secondaryAction")}
              </ButtonLink>
            </div>
          </FadeIn>
        </HeroParallax>
      </Container>
    </section>
  );
}
