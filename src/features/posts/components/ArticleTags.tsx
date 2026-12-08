import { useTranslations } from "next-intl";

import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";

import styles from "./ArticleTags.module.css";

type ArticleTagsProps = {
  tags: string[];
};

// The topics of a post, under its last paragraph.
export function ArticleTags({ tags }: ArticleTagsProps) {
  const t = useTranslations("posts");

  if (tags.length === 0) return null;

  return (
    <Container width="narrow">
      <ul className={styles.tags} aria-label={t("tagsLabel")}>
        {tags.map((tag) => (
          <li key={tag}>
            <Tag>{tag}</Tag>
          </li>
        ))}
      </ul>
    </Container>
  );
}
