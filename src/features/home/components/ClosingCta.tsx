import { useTranslations } from "next-intl";

import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

import styles from "./ClosingCta.module.css";

// The last section of the home page: one sentence and one button to the contact page.
export function ClosingCta() {
  const t = useTranslations("home.closing");

  return (
    <section className={styles.closing}>
      <Container className={styles.inner}>
        <Reveal>
          <h2 className="h1">{t("title")}</h2>
        </Reveal>
        <Reveal index={1}>
          <p className={`lead muted ${styles.lead}`}>{t("lead")}</p>
        </Reveal>
        <Reveal index={2}>
          <ButtonLink href="/contact" className={styles.action}>
            {t("action")}
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
