import { getTranslations } from "next-intl/server";

import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

import styles from "./not-found.module.css";

export default async function NotFoundPage() {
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
