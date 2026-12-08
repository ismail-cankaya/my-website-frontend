import { useLocale, useTranslations } from "next-intl";

import { formatDate } from "@/lib/format/formatDate";
import { Link } from "@/lib/i18n/navigation";

import { getPostHref } from "../paths";
import type { LocalizedPost } from "../types";
import styles from "./PostRow.module.css";

type PostRowProps = {
  post: LocalizedPost;
  // h3 under a section title (home), h2 directly under the page title (list pages).
  headingLevel?: "h2" | "h3";
};

// One line of a post list: date · title · type →. The whole row is one link.
// On hover the row slides a little to the right.
export function PostRow({ post, headingLevel = "h3" }: PostRowProps) {
  const t = useTranslations("posts");
  const locale = useLocale();
  const Heading = headingLevel;

  return (
    <Link href={getPostHref(post.type, post.slug)} className={styles.row}>
      <time dateTime={post.publishedAt} className="small muted">
        {formatDate(post.publishedAt, locale)}
      </time>
      <Heading className={styles.title}>{post.title}</Heading>
      <span className={styles.type}>
        {t(`types.${post.type}`)}
        <span className={styles.arrow} aria-hidden="true">
          →
        </span>
      </span>
    </Link>
  );
}
