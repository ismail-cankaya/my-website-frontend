import { useTranslations } from "next-intl";

import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";

import type { SkillGroup } from "../types";
import styles from "./Skills.module.css";

type SkillsProps = {
  groups: SkillGroup[];
};

// What I work with, in groups. No percentages or stars: they measure nothing.
export function Skills({ groups }: SkillsProps) {
  const t = useTranslations("about.skills");

  if (groups.length === 0) return null;

  return (
    <section className={styles.section}>
      <Container>
        <Reveal>
          <SectionHeading title={t("title")} />
        </Reveal>
        <dl className={styles.groups}>
          {groups.map((group, index) => (
            <Reveal key={group.title} index={index} className={styles.group}>
              <dt className="h4">{group.title}</dt>
              <dd className={styles.items}>
                {group.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}
