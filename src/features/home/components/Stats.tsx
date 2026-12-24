import { getLocale, getTranslations } from "next-intl/server";

import { Container } from "@/components/ui/Container";
import { StatList } from "@/components/ui/StatList";
import { getPosts } from "@/features/posts/api";
import { getProjects } from "@/features/projects/api";

import { getSiteStats } from "../siteStats";
import styles from "./Stats.module.css";

// Numbers counted from what is published on the site (siteStats.ts).
export async function Stats() {
  const locale = await getLocale();
  const t = await getTranslations("home.stats");
  const [projects, posts] = await Promise.all([getProjects(locale), getPosts(locale, "blog")]);
  const stats = getSiteStats(projects, posts);

  if (stats.length === 0) return null;

  return (
    <section className={styles.stats} aria-label={t("label")}>
      <Container>
        <StatList items={stats.map((stat) => ({ ...stat, label: t(stat.id) }))} locale={locale} />
      </Container>
    </section>
  );
}
