"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import styles from "./StickyStory.module.css";

export type StoryStep = {
  id: string;
  eyebrow: string;
  // Without a title, the body text is shown larger and carries the step on its own.
  title?: string;
  body: string;
  // The picture shown on the sticky side while this step is active.
  visual: ReactNode;
};

type StickyStoryProps = {
  steps: StoryStep[];
  // Heading level of the step titles, so the page outline stays correct.
  titleLevel?: "h2" | "h3";
};

// The middle line of the screen: a step is "active" while it crosses it.
const MIDDLE_OF_SCREEN = "-50% 0px -50% 0px";

// Two columns: the visual on the left stays in place (sticky) while the steps
// on the right scroll past. Each step that reaches the middle of the screen
// becomes active and swaps the visual. On phones nothing sticks (CSS), the steps simply stack.
export function StickyStory({ steps, titleLevel = "h3" }: StickyStoryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const storyRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          setActiveIndex(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: MIDDLE_OF_SCREEN },
    );

    for (const step of stepRefs.current) {
      if (step) observer.observe(step);
    }
    // Without JavaScript every step stays fully visible; dimming starts only from here on.
    if (storyRef.current) storyRef.current.dataset.enhanced = "true";

    return () => observer.disconnect();
  }, []);

  const Title = titleLevel;

  return (
    <div ref={storyRef} className={styles.story}>
      <div className={styles.visual} aria-hidden="true">
        <div className={styles.screens}>
          {steps.map((step, index) => (
            <div
              key={step.id}
              className={styles.screen}
              data-active={index === activeIndex || undefined}
            >
              {step.visual}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.steps}>
        {steps.map((step, index) => (
          <article
            key={step.id}
            ref={(element) => {
              stepRefs.current[index] = element;
            }}
            data-index={index}
            data-active={index === activeIndex || undefined}
            className={styles.step}
          >
            <p className="eyebrow">{step.eyebrow}</p>
            {step.title && <Title className="h3">{step.title}</Title>}
            <p className={step.title ? "muted" : "lead"}>{step.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
