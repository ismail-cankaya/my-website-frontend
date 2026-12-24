"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState, type SyntheticEvent } from "react";

import { ButtonAnchor } from "@/components/ui/Button";

import { deleteMessage, markMessage } from "../browserApi";
import { formatUpdatedAt } from "../display";
import type { AdminMessage } from "../types";
import { ConfirmDialog } from "./ConfirmDialog";
import styles from "./MessageItem.module.css";

type MessageItemProps = {
  message: AdminMessage;
  now: string;
};

function getReplyHref({ email, subject }: AdminMessage): string {
  return `mailto:${email}?subject=${encodeURIComponent(`Re: ${subject}`)}`;
}

// One message: a line that opens (<details>). Opening an unread message marks it as read.
export function MessageItem({ message, now }: MessageItemProps) {
  const t = useTranslations("admin.messages");
  const router = useRouter();
  const [isRead, setIsRead] = useState(message.isRead);
  const [isDeleting, setIsDeleting] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  // The server draws the list and the menu's unread number: refresh() asks for both again.
  async function run(task: () => Promise<void>) {
    setHasFailed(false);
    try {
      await task();
      router.refresh();
    } catch {
      setHasFailed(true);
    }
  }

  function setRead(next: boolean) {
    return run(async () => {
      await markMessage(message.id, next);
      setIsRead(next);
    });
  }

  function handleToggle(event: SyntheticEvent<HTMLDetailsElement>) {
    if (event.currentTarget.open && !isRead) void setRead(true);
  }

  function handleDelete() {
    setIsDeleting(false);
    void run(() => deleteMessage(message.id));
  }

  return (
    <li className={styles.item} data-unread={!isRead || undefined}>
      <details onToggle={handleToggle}>
        <summary className={styles.summary}>
          <span className={styles.name}>
            {!isRead && <span className="visually-hidden">{t("unreadPrefix")} </span>}
            {message.name}
          </span>
          <span className={styles.subject}>{message.subject}</span>
          <time dateTime={message.createdAt} className={styles.time}>
            {formatUpdatedAt(message.createdAt, new Date(now))}
          </time>
        </summary>
        <div className={styles.body}>
          <p className={styles.sender}>
            {message.email} · {t(`locales.${message.locale}`)}
          </p>
          <p className={styles.text}>{message.message}</p>
          <div className={styles.actions}>
            <ButtonAnchor href={getReplyHref(message)} size="small">
              {t("reply")}
            </ButtonAnchor>
            <button type="button" className={styles.action} onClick={() => setRead(!isRead)}>
              {isRead ? t("markUnread") : t("markRead")}
            </button>
            <button type="button" className={styles.action} onClick={() => setIsDeleting(true)}>
              {t("delete")}
            </button>
          </div>
        </div>
      </details>
      {hasFailed && (
        <p role="alert" className={styles.error}>
          {t("failed")}
        </p>
      )}
      <ConfirmDialog
        open={isDeleting}
        title={t("deleteTitle")}
        body={t("deleteBody", { name: message.name })}
        confirmLabel={t("delete")}
        tone="danger"
        onConfirm={handleDelete}
        onCancel={() => setIsDeleting(false)}
      />
    </li>
  );
}
