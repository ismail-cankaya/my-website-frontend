import type { ComponentProps } from "react";

import styles from "./Panel.module.css";

// "raised": one tone lighter than the navy page. "sand": the light tone.
// "navy": the dark tone, used on sand pages (article cover).
// The page background never changes (decision 005); other tones only come as panels.
export type PanelTone = "raised" | "sand" | "navy";

type PanelProps = ComponentProps<"div"> & {
  tone: PanelTone;
};

const TONE_CLASS: Record<PanelTone, string> = {
  raised: "panel-raised",
  sand: "panel-sand",
  navy: "panel-navy",
};

// A rounded block with its own color tone. Everything inside adapts,
// because the theme class re-declares the color tokens (themes.css).
export function Panel({ tone, className, ...rest }: PanelProps) {
  const classNames = [styles.panel, TONE_CLASS[tone], className];

  return <div className={classNames.filter(Boolean).join(" ")} {...rest} />;
}
