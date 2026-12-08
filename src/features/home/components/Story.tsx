import { useTranslations } from "next-intl";

import { StickyStory, type StoryStep } from "@/components/motion/StickyStory";
import { Panel } from "@/components/ui/Panel";
import { ProductMock, type ProductMockVariant } from "@/components/ui/ProductMock";
import { SectionHeading } from "@/components/ui/SectionHeading";

import styles from "./Story.module.css";

// The three steps of how a product comes to life, each with its own screen.
const STEPS: { id: "plan" | "track" | "ship"; visual: ProductMockVariant }[] = [
  { id: "plan", visual: "list" },
  { id: "track", visual: "grid" },
  { id: "ship", visual: "code" },
];

export function Story() {
  const t = useTranslations("home.story");

  const steps: StoryStep[] = STEPS.map((step) => ({
    id: step.id,
    eyebrow: t(`${step.id}.eyebrow`),
    title: t(`${step.id}.title`),
    body: t(`${step.id}.body`),
    visual: <ProductMock variant={step.visual} size="fill" />,
  }));

  return (
    <section className={styles.story}>
      <Panel tone="sand">
        <SectionHeading title={t("title")} />
        <StickyStory steps={steps} />
      </Panel>
    </section>
  );
}
