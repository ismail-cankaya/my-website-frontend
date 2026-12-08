import { useTranslations } from "next-intl";

import { StickyStory, type StoryStep } from "@/components/motion/StickyStory";
import { Panel } from "@/components/ui/Panel";
import { ProductMock, type ProductMockVariant } from "@/components/ui/ProductMock";
import { SectionHeading } from "@/components/ui/SectionHeading";

import styles from "./HowWeWork.module.css";

// Our way of working in three steps, told as a sticky story on a light panel.
const STEPS: { id: "discover" | "build" | "maintain"; visual: ProductMockVariant }[] = [
  { id: "discover", visual: "list" },
  { id: "build", visual: "code" },
  { id: "maintain", visual: "chart" },
];

export function HowWeWork() {
  const t = useTranslations("about.process");

  const steps: StoryStep[] = STEPS.map((step) => ({
    id: step.id,
    eyebrow: t(`${step.id}.eyebrow`),
    title: t(`${step.id}.title`),
    body: t(`${step.id}.body`),
    visual: <ProductMock variant={step.visual} size="fill" />,
  }));

  return (
    <section className={styles.section}>
      <Panel tone="sand">
        <SectionHeading title={t("title")} />
        <StickyStory steps={steps} />
      </Panel>
    </section>
  );
}
