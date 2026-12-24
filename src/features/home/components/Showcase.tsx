import { getLocale, getTranslations } from "next-intl/server";

import { PanelGrow } from "@/components/motion/PanelGrow";
import { Reveal } from "@/components/motion/Reveal";
import { ScaleOnScroll } from "@/components/motion/ScaleOnScroll";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Panel } from "@/components/ui/Panel";
import { ContentVisual } from "@/components/ui/ContentVisual";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedProjects } from "@/features/projects/api";

import styles from "./Showcase.module.css";

// The first featured project, shown large on a raised panel.
// The panel widens as it arrives and the product screen grows from 86% to full size.
export async function Showcase() {
  const locale = await getLocale();
  const t = await getTranslations("home.showcase");
  const [project] = await getFeaturedProjects(locale, 1);

  if (!project) return null;

  const projectHref = { pathname: "/projects/[slug]", params: { slug: project.slug } } as const;

  return (
    <section className={styles.showcase}>
      <PanelGrow>
        <Panel tone="raised">
          <Reveal>
            <SectionHeading
              eyebrow={`${t("eyebrow")} · ${project.title}`}
              title={project.headline}
              action={<ArrowLink href={projectHref}>{t("action")}</ArrowLink>}
            />
          </Reveal>
          <ScaleOnScroll className={styles.frame}>
            <ContentVisual image={project.image} drawing={project.visual} />
          </ScaleOnScroll>
        </Panel>
      </PanelGrow>
    </section>
  );
}
