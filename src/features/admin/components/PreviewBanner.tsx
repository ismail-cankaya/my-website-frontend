import { useTranslations } from "next-intl";

import { Container } from "@/components/ui/Container";

import styles from "./PreviewBanner.module.css";

// The strip on top of a draft preview: says the page is not on the site yet
// and leads back to the form. Written in the site's language (preview.*).
export function PreviewBanner({ projectId }: { projectId: string }) {
  const t = useTranslations("preview");

  return (
    <Container>
      <div className={`panel-sand ${styles.banner}`} role="note">
        <p className={styles.text}>{t("banner")}</p>
        {/* A plain <a>: the panel is another root layout, a full page load is expected. */}
        <a href={`/admin/projects/${projectId}`} className={styles.link}>
          {t("backToEditor")}
        </a>
      </div>
    </Container>
  );
}
