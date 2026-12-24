import { useTranslations } from "next-intl";

import { Link } from "@/lib/i18n/navigation";

import styles from "./TagFilter.module.css";

type TagFilterProps = {
  tags: string[];
  // The chosen tag, or "".
  current: string;
};

// Every tag as a link to the list filtered by it; the chosen one links back to the whole list.
export function TagFilter({ tags, current }: TagFilterProps) {
  const t = useTranslations("posts");

  if (tags.length === 0) return null;

  return (
    <ul className={styles.tags} aria-label={t("tagsLabel")}>
      {tags.map((tag) => {
        const isCurrent = tag === current;
        return (
          <li key={tag}>
            <Link
              href={isCurrent ? "/blog" : { pathname: "/blog", query: { tag } }}
              replace
              scroll={false}
              aria-current={isCurrent ? "true" : undefined}
              className={styles.tag}
            >
              {tag}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
