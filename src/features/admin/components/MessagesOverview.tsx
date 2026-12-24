import { useTranslations } from "next-intl";
import Link from "next/link";

import { getPageCount } from "../postList";
import type { AdminMessage, MessagesMeta } from "../types";
import { MessageItem } from "./MessageItem";
import listStyles from "./PostList.module.css";
import styles from "./PostsOverview.module.css";

type MessagesOverviewProps = {
  messages: AdminMessage[];
  meta: MessagesMeta;
  now: string;
};

// The inbox: messages from the contact form, newest first, with page links.
export function MessagesOverview({ messages, meta, now }: MessagesOverviewProps) {
  const t = useTranslations("admin.messages");
  const tPosts = useTranslations("admin.posts");
  const pageCount = getPageCount(meta);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>{t("title")}</h1>
        <p className={styles.pageInfo}>{t("unread", { count: meta.unread })}</p>
      </header>
      {messages.length > 0 ? (
        <ul className={listStyles.list} aria-label={t("listLabel")}>
          {messages.map((message) => (
            <MessageItem key={message.id} message={message} now={now} />
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>{t("empty")}</p>
      )}
      {pageCount > 1 && (
        <nav aria-label={tPosts("pagination")} className={styles.pagination}>
          {meta.page > 1 && (
            <Link href={`/admin/messages?page=${meta.page - 1}`} className={styles.pageLink}>
              {tPosts("previousPage")}
            </Link>
          )}
          <span className={styles.pageInfo}>
            {tPosts("pageOf", { page: meta.page, pages: pageCount })}
          </span>
          {meta.page < pageCount && (
            <Link href={`/admin/messages?page=${meta.page + 1}`} className={styles.pageLink}>
              {tPosts("nextPage")}
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
