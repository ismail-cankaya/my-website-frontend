import { useTranslations } from "next-intl";

import { StickyStory, type StoryStep } from "@/components/motion/StickyStory";
import { Panel } from "@/components/ui/Panel";
import { ContentVisual } from "@/components/ui/ContentVisual";
import type { ProductMockVariant } from "@/components/ui/ProductMock";
import { SectionHeading } from "@/components/ui/SectionHeading";

import type { LocalizedProject } from "../types";
import styles from "./ProjectStory.module.css";

type ProjectStoryProps = {
  project: LocalizedProject;
};

// Problem -> Solution -> Result, told as a sticky story on a light panel.
export function ProjectStory({ project }: ProjectStoryProps) {
  const t = useTranslations("projects.story");

  // A real picture stays in place while the text scrolls; drawings change with the step.
  const stepVisual = (drawing: ProductMockVariant) => (
    <ContentVisual image={project.image} drawing={drawing} size="fill" />
  );

  const steps: StoryStep[] = [
    {
      id: "problem",
      eyebrow: t("problem"),
      body: project.problem,
      visual: stepVisual("list"),
    },
    {
      id: "solution",
      eyebrow: t("solution"),
      body: project.solution,
      visual: stepVisual(project.visual),
    },
    {
      id: "result",
      eyebrow: t("result"),
      body: project.result,
      visual: stepVisual("chart"),
    },
  ];

  return (
    <section className={styles.section}>
      <Panel tone="sand">
        <SectionHeading title={t("title")} />
        <StickyStory steps={steps} />
      </Panel>
    </section>
  );
}
