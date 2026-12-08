import { useTranslations } from "next-intl";

import { WordHighlight } from "@/components/motion/WordHighlight";
import { Container } from "@/components/ui/Container";

import styles from "./Statement.module.css";

// One large paragraph about how we work. Its words light up while scrolling.
export function Statement() {
  const t = useTranslations("home");

  return (
    <section className={styles.statement}>
      <Container>
        <WordHighlight text={t("statement")} className={styles.text} />
      </Container>
    </section>
  );
}
