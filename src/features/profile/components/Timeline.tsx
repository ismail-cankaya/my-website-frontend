import { useTranslations } from "next-intl";

import { Reveal } from "@/components/motion/Reveal";
import { Panel } from "@/components/ui/Panel";
import { SectionHeading } from "@/components/ui/SectionHeading";

import { formatYears, groupTimeline } from "../profileView";
import type { TimelineEntry } from "../types";
import styles from "./Timeline.module.css";

function Entry({ entry }: { entry: TimelineEntry }) {
  const t = useTranslations("about.timeline");

  return (
    <li className={styles.entry}>
      <p className={`small muted ${styles.years}`}>{formatYears(entry, t("present"))}</p>
      <div className={styles.text}>
        <h4 className={styles.title}>
          {entry.url ? (
            <a href={entry.url} rel="noopener" className={styles.link}>
              {entry.title}
            </a>
          ) : (
            entry.title
          )}
        </h4>
        {entry.place && <p className="small muted">{entry.place}</p>}
        {entry.description && <p>{entry.description}</p>}
      </div>
    </li>
  );
}

type TimelineProps = {
  entries: TimelineEntry[];
};

// Work, education, competitions and certificates on a light panel, newest first in each part.
export function Timeline({ entries }: TimelineProps) {
  const t = useTranslations("about.timeline");
  const groups = groupTimeline(entries);

  if (groups.length === 0) return null;

  return (
    <section className={styles.section}>
      <Panel tone="sand">
        <SectionHeading title={t("title")} />
        <div className={styles.groups}>
          {groups.map(({ kind, entries: groupEntries }) => (
            <Reveal key={kind} className={styles.group}>
              <h3 className="eyebrow">{t(`kinds.${kind}`)}</h3>
              <ol className={styles.entries}>
                {groupEntries.map((entry, index) => (
                  <Entry key={index} entry={entry} />
                ))}
              </ol>
            </Reveal>
          ))}
        </div>
      </Panel>
    </section>
  );
}
