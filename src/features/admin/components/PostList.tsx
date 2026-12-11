import { useTranslations } from "next-intl";
import Link from "next/link";

import { formatUpdatedAt, getDisplayTitle, getStatusKind } from "../display";
import { getPostFormPath } from "../postList";
import type { AdminPostSummary } from "../types";
import styles from "./PostList.module.css";
import { StatusBadge } from "./StatusBadge";

type PostListProps = {
  posts: AdminPostSummary[];
  // The server's clock when the page was rendered ("2 saat önce").
  now: string;
};

// One page of a list (blog posts or news), last changed first: title, state, who saved it and when.
export function PostList({ posts, now }: PostListProps) {
  const t = useTranslations("admin.posts");
  const nowDate = new Date(now);

  return (
    <ul className={styles.list} aria-label={t("listLabel")}>
      {posts.map((post) => {
        const title = getDisplayTitle(post.titles, t("untitled"));
        const time = formatUpdatedAt(post.updatedAt, nowDate);
        // Sample (seed) content has no editor: then only the time is shown.
        const updated = post.updatedBy ? t("updatedBy", { name: post.updatedBy.name, time }) : time;

        return (
          <li key={post.id} className={styles.row}>
            <Link href={getPostFormPath(post.id)} className={styles.title}>
              {title}
            </Link>
            <StatusBadge kind={getStatusKind(post)} />
            <span className={styles.meta}>{updated}</span>
          </li>
        );
      })}
    </ul>
  );
}
