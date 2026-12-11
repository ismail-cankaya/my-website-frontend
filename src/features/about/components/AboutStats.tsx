import { useLocale, useTranslations } from "next-intl";

import { Container } from "@/components/ui/Container";
import { StatList, type StatItem } from "@/components/ui/StatList";

import styles from "./AboutStats.module.css";

// Company numbers. Placeholder values until the API provides them (Phase 7c).
const ABOUT_STATS = [
  { id: "projects", value: 12 },
  { id: "years", value: 4 },
  { id: "releases", value: 340 },
] as const;

export function AboutStats() {
  const t = useTranslations("about.stats");
  const locale = useLocale();

  const items: StatItem[] = ABOUT_STATS.map((stat) => ({ ...stat, label: t(stat.id) }));

  return (
    <section className={styles.stats} aria-label={t("label")}>
      <Container>
        <StatList items={items} locale={locale} />
      </Container>
    </section>
  );
}
