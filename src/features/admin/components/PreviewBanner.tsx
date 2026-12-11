import { useTranslations } from "next-intl";

import { Container } from "@/components/ui/Container";

import styles from "./PreviewBanner.module.css";

// The strip on top of a draft preview: says the page is not on the site yet
// and leads back to the form. Written in the site's language (preview.*).
type PreviewBannerProps = {
  editorPath: string;
  // A tone other than the page's (Decision 005): sand on the navy project page,
  // navy on the sand article page.
  panel: "sand" | "navy";
};

const PANEL_CLASS = { sand: "panel-sand", navy: "panel-navy" } as const;

export function PreviewBanner({ editorPath, panel }: PreviewBannerProps) {
  const t = useTranslations("preview");

  return (
    <Container>
      <div className={`${PANEL_CLASS[panel]} ${styles.banner}`} role="note">
        <p className={styles.text}>{t("banner")}</p>
        {/* A plain <a>: the panel is another root layout, a full page load is expected. */}
        <a href={editorPath} className={styles.link}>
          {t("backToEditor")}
        </a>
      </div>
    </Container>
  );
}
