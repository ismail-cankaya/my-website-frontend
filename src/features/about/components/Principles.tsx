import { useTranslations } from "next-intl";

import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

import styles from "./Principles.module.css";

const PRINCIPLES = ["question", "measure", "lasting"] as const;

// Three principles side by side, each with its number, title and a short explanation.
// An ordered list, because the numbers are part of the content.
export function Principles() {
  const t = useTranslations("about.principles");

  return (
    <section className={styles.section}>
      <Container>
        <Reveal>
          <SectionHeading title={t("title")} />
        </Reveal>
        <ol className={styles.list}>
          {PRINCIPLES.map((principle, index) => (
            <li key={principle}>
              <Reveal index={index} className={styles.item}>
                <span className={`eyebrow ${styles.number}`} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="h4">{t(`${principle}.title`)}</h3>
                <p className="muted">{t(`${principle}.body`)}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
