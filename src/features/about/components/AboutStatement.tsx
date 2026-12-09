import { useTranslations } from "next-intl";

import { WordHighlight } from "@/components/motion/WordHighlight";
import { Container } from "@/components/ui/Container";

import styles from "./AboutStatement.module.css";

// One large paragraph about what we value. Its words light up while scrolling.
export function AboutStatement() {
  const t = useTranslations("about");

  return (
    <section className={styles.statement}>
      <Container>
        <WordHighlight text={t("statement")} className={styles.text} />
      </Container>
    </section>
  );
}
