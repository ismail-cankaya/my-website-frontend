import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import type { MetricFormat } from "@/lib/format/formatMetric";

import styles from "./StatList.module.css";

export type StatItem = {
  id: string;
  value: number;
  label: string;
  format?: MetricFormat;
  decimals?: number;
};

type StatListProps = {
  items: StatItem[];
  locale: string;
};

// A row of big numbers with a short label under each.
// Numbers count up when they scroll into view; the items appear one after another.
export function StatList({ items, locale }: StatListProps) {
  return (
    <dl className={styles.list}>
      {items.map((item, index) => (
        <Reveal key={item.id} index={index} className={styles.item}>
          <dt className={`muted ${styles.label}`}>{item.label}</dt>
          <dd className={styles.value}>
            <CountUp
              value={item.value}
              locale={locale}
              format={item.format}
              decimals={item.decimals}
            />
          </dd>
        </Reveal>
      ))}
    </dl>
  );
}
