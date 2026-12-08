import { getTranslations } from "next-intl/server";

import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

import styles from "./NotFoundView.module.css";

// The "page not found" content. Both route groups show it from their own
// not-found.tsx, so a missing article gets the sand theme and a missing page the navy one.
export async function NotFoundView() {
  const t = await getTranslations("notFound");

  return (
    <Container className={styles.notFound}>
      <p className="eyebrow">{t("eyebrow")}</p>
      <h1 className="h1">{t("title")}</h1>
      <p className="lead muted">{t("description")}</p>
      <ButtonLink href="/">{t("action")}</ButtonLink>
    </Container>
  );
}
