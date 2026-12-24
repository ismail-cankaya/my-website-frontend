import { useTranslations } from "next-intl";

import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";
import { Link } from "@/lib/i18n/navigation";

import type { PostType } from "../types";
import styles from "./ArticleTags.module.css";

type ArticleTagsProps = {
  tags: string[];
  type: PostType;
};

// The topics of a post, under its last paragraph. A blog tag leads to the posts with it.
export function ArticleTags({ tags, type }: ArticleTagsProps) {
  const t = useTranslations("posts");

  if (tags.length === 0) return null;

  return (
    <Container width="narrow">
      <ul className={styles.tags} aria-label={t("tagsLabel")}>
        {tags.map((tag) => (
          <li key={tag}>
            {type === "blog" ? (
              <Link href={{ pathname: "/blog", query: { tag } }} className={styles.link}>
                <Tag>{tag}</Tag>
              </Link>
            ) : (
              <Tag>{tag}</Tag>
            )}
          </li>
        ))}
      </ul>
    </Container>
  );
}
