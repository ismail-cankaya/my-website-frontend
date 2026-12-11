import { useTranslations } from "next-intl";
import Link from "next/link";

import type { PageMeta } from "@/lib/api-client";

import { getPageCount, getPostsHref, type PostsQuery } from "../postList";
import { POST_TYPES, type AdminPostSummary, type PostType } from "../types";
import { NewPostButtons } from "./NewPostButtons";
import { PostList } from "./PostList";
import styles from "./PostsOverview.module.css";

type PostsOverviewProps = {
  posts: AdminPostSummary[];
  meta: PageMeta;
  query: PostsQuery;
  now: string;
};

// "Tümü" is the filter without a type.
const FILTERS: Array<PostType | undefined> = [undefined, ...POST_TYPES];

// The post list page (Phase 6b, Decision 1): title and the two "new" buttons,
// the type filter, one page of posts (or an empty note) and the page links.
export function PostsOverview({ posts, meta, query, now }: PostsOverviewProps) {
  const t = useTranslations("admin.posts");
  const pageCount = getPageCount(meta);
  const emptyText = query.type ? t("emptyFiltered") : t("empty");

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>{t("title")}</h1>
        <NewPostButtons />
      </header>
      <nav aria-label={t("filterLabel")}>
        <ul className={styles.filters}>
          {FILTERS.map((type) => {
            const isCurrent = type === query.type;
            return (
              <li key={type ?? "all"}>
                <Link
                  href={getPostsHref({ type, page: 1 })}
                  className={styles.filter}
                  aria-current={isCurrent ? "page" : undefined}
                >
                  {t(`filters.${type ?? "all"}`)}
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
              href={getPostsHref({ ...query, page: query.page - 1 })}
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
              href={getPostsHref({ ...query, page: query.page + 1 })}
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
