import { useLocale, useTranslations } from "next-intl";

import { formatDate } from "@/lib/format/formatDate";
import { Link } from "@/lib/i18n/navigation";

import { getPostHref } from "../paths";
import type { LocalizedPost } from "../types";
import styles from "./PostCard.module.css";

type PostCardProps = {
  post: LocalizedPost;
};

// A text-only card for "More posts" under an article: type · date, title, excerpt.
export function PostCard({ post }: PostCardProps) {
  const t = useTranslations("posts");
  const locale = useLocale();

  return (
    <Link href={getPostHref(post.type, post.slug)} className={styles.card}>
      <p className="eyebrow muted">
        {t(`types.${post.type}`)} ·{" "}
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, locale)}</time>
      </p>
      <h3 className="h4">{post.title}</h3>
      <p className="small muted">{post.excerpt}</p>
      <span className={styles.action}>
        {t("readAction")}
        <span className={styles.arrow} aria-hidden="true">
          →
        </span>
      </span>
    </Link>
  );
}
