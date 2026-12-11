import { useLocale, useTranslations } from "next-intl";

import { Container } from "@/components/ui/Container";
import { StatList, type StatItem } from "@/components/ui/StatList";

import styles from "./Stats.module.css";

// Company numbers. Placeholder values until the API provides them (Phase 7c).
const COMPANY_STATS = [
  { id: "projects", value: 12 },
  { id: "articles", value: 48 },
  { id: "uptime", value: 99.9, format: "percent", decimals: 1 },
] as const;

export function Stats() {
  const t = useTranslations("home.stats");
  const locale = useLocale();

  const items: StatItem[] = COMPANY_STATS.map((stat) => ({ ...stat, label: t(stat.id) }));

  return (
    <section className={styles.stats} aria-label={t("label")}>
      <Container>
        <StatList items={items} locale={locale} />
      </Container>
    </section>
  );
}
