import { useTranslations } from "next-intl";
import Link from "next/link";

import type { PageMeta } from "@/lib/api-client";

import { DRAFT_STATUSES, getPageCount, getPostsHref, type PostsQuery } from "../postList";
import type { AdminPostSummary, DraftStatus, PostType } from "../types";
import { NewPostButton } from "./NewPostButton";
import { PostList } from "./PostList";
import styles from "./PostsOverview.module.css";

type PostsOverviewProps = {
  type: PostType;
  posts: AdminPostSummary[];
  meta: PageMeta;
  query: PostsQuery;
  now: string;
};

// "Hepsi" is the filter without a status.
const FILTERS: Array<DraftStatus | undefined> = [undefined, ...DRAFT_STATUSES];

// The blog list or the news list (Phase 6 design, "Yazı listesi"): title and the
// "new" button, the status filter, one page of posts (or an empty note) and the page links.
export function PostsOverview({ type, posts, meta, query, now }: PostsOverviewProps) {
  const t = useTranslations("admin.posts");
  const pageCount = getPageCount(meta);
  const emptyText = query.status ? t("emptyFiltered") : t(`empty.${type}`);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>{t(`title.${type}`)}</h1>
        <NewPostButton type={type} />
      </header>
      <nav aria-label={t("filterLabel")}>
        <ul className={styles.filters}>
          {FILTERS.map((status) => {
            const isCurrent = status === query.status;
            return (
              <li key={status ?? "all"}>
                <Link
                  href={getPostsHref(type, { status, page: 1 })}
                  className={styles.filter}
                  aria-current={isCurrent ? "page" : undefined}
                >
                  {t(`filters.${status ?? "all"}`)}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      {posts.length > 0 ? (
        <PostList posts={posts} now={now} />
      ) : (
        <p className={styles.empty}>{emptyText}</p>
      )}
      {pageCount > 1 && (
        <nav aria-label={t("pagination")} className={styles.pagination}>
          {query.page > 1 && (
            <Link
              href={getPostsHref(type, { ...query, page: query.page - 1 })}
              className={styles.pageLink}
            >
              {t("previousPage")}
            </Link>
          )}
          <span className={styles.pageInfo}>
            {t("pageOf", { page: query.page, pages: pageCount })}
          </span>
          {query.page < pageCount && (
            <Link
              href={getPostsHref(type, { ...query, page: query.page + 1 })}
              className={styles.pageLink}
            >
              {t("nextPage")}
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
