import { useTranslations } from "next-intl";

import { StickyStory, type StoryStep } from "@/components/motion/StickyStory";
import { Panel } from "@/components/ui/Panel";
import { ProductMock } from "@/components/ui/ProductMock";
import { SectionHeading } from "@/components/ui/SectionHeading";

import type { LocalizedProject } from "../types";
import styles from "./ProjectStory.module.css";

type ProjectStoryProps = {
  project: LocalizedProject;
};

// Problem -> Solution -> Result, told as a sticky story on a light panel.
export function ProjectStory({ project }: ProjectStoryProps) {
  const t = useTranslations("projects.story");

  const steps: StoryStep[] = [
    {
      id: "problem",
      eyebrow: t("problem"),
      body: project.problem,
      visual: <ProductMock variant="list" size="fill" />,
    },
    {
      id: "solution",
      eyebrow: t("solution"),
      body: project.solution,
      visual: <ProductMock variant={project.visual} size="fill" />,
    },
    {
      id: "result",
      eyebrow: t("result"),
      body: project.result,
      visual: <ProductMock variant="chart" size="fill" />,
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
