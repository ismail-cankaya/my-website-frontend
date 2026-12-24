import { getLocale, getTranslations } from "next-intl/server";

import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

import { getFeaturedProjects } from "../api";
import { ProjectGrid } from "./ProjectGrid";
import styles from "./FeaturedProjects.module.css";

// Home page section: three featured projects and a link to all of them.
export async function FeaturedProjects() {
  const locale = await getLocale();
  const t = await getTranslations("home.featured");
  const projects = await getFeaturedProjects(locale);

  if (projects.length === 0) return null;

  return (
    <section className={styles.section}>
      <Container>
        <Reveal>
          <SectionHeading
            title={t("title")}
            action={<ArrowLink href="/projects">{t("action")}</ArrowLink>}
          />
        </Reveal>
        <ProjectGrid projects={projects} label={t("title")} />
      </Container>
    </section>
  );
}
