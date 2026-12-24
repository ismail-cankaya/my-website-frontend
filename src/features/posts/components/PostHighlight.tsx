import { useLocale, useTranslations } from "next-intl";

import { Panel } from "@/components/ui/Panel";
import { ContentVisual } from "@/components/ui/ContentVisual";
import { formatDate } from "@/lib/format/formatDate";
import { Link } from "@/lib/i18n/navigation";

import { getPostHref } from "../paths";
import type { PostSummary } from "../types";
import styles from "./PostHighlight.module.css";

type PostHighlightProps = {
  post: PostSummary;
};

// The newest post at the top of a list page, larger than the rest:
// text on one side, its cover picture on the other, in a raised panel.
export function PostHighlight({ post }: PostHighlightProps) {
  const t = useTranslations("posts");
  const locale = useLocale();

  return (
    <Panel tone="raised" className={styles.panel}>
      <Link href={getPostHref(post.type, post.slug)} className={styles.link}>
        <div className={styles.text}>
          <p className="eyebrow muted">
            {t(`types.${post.type}`)} ·{" "}
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, locale)}</time>
          </p>
          <h2 className={`h2 ${styles.title}`}>{post.title}</h2>
          <p className="lead muted">{post.excerpt}</p>
          <span className={styles.action}>
            {t("readAction")}
            <span className={styles.arrow} aria-hidden="true">
              →
            </span>
          </span>
        </div>
        <ContentVisual image={post.image} drawing={post.cover} className={styles.visual} />
      </Link>
    </Panel>
  );
}
