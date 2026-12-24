import { useTranslations } from "next-intl";

import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";

import styles from "./PrivacyNotice.module.css";

// The order of the sections; the texts are in messages/*.json.
const SECTIONS = ["contact", "logs", "cookies", "sharing", "rights"] as const;

// What the site stores about a visitor and why. It describes what the code
// really does: change both together.
export function PrivacyNotice() {
  const t = useTranslations("privacy");

  return (
    <Container width="narrow" className={styles.notice}>
      <h1 className="h1">{t("title")}</h1>
      <p className="lead muted">{t("lead")}</p>
      {SECTIONS.map((section) => (
        <section key={section} className={styles.section}>
          <h2 className="h4">{t(`sections.${section}.title`)}</h2>
          <p>{t(`sections.${section}.body`)}</p>
        </section>
      ))}
      <ArrowLink href="/contact">{t("action")}</ArrowLink>
    </Container>
  );
}
