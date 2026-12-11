"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/Button";

import { getAvailableActions } from "../actions";
import { formatUpdatedAt, getStatusKind } from "../display";
import { useConfirmNavigation } from "../UnsavedChanges";
import type { DraftState } from "../types";
import type { ActionName } from "../useDraftActions";
import styles from "./ActionBar.module.css";
import { StatusBadge } from "./StatusBadge";

// The list the form belongs to, the first step of the breadcrumb.
export type EditorSection = { label: string; href: string };

export type ActionBarProps = {
  section: EditorSection;
  title: string;
  state: DraftState;
  isDirty: boolean;
  pending: ActionName | null;
  lastDone: ActionName | null;
  // The server's clock at render time (same text on server and browser).
  now: string;
  onSave: () => void;
  onPublish: () => void;
  onPreview: () => void;
  onDiscard: () => void;
  onUnpublish: () => void;
  onDelete: () => void;
};

// The "2 saat önce" clock: starts from the server's time, then ticks every 30 s.
function useNow(initial: string): Date {
  const [now, setNow] = useState(() => new Date(initial));

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(timer);
  }, []);

  return now;
}

// The bar above the form: where you are, the state, who saved last, and the actions.
// It sticks to the top while the long form scrolls.
export function ActionBar(props: ActionBarProps) {
  const { section, title, state, isDirty, pending, lastDone, now } = props;
  const t = useTranslations("admin.actions");
  const navigate = useConfirmNavigation();
  const currentTime = useNow(now);
  const { canDiscard, canUnpublish } = getAvailableActions(state, isDirty);
  const isBusy = pending !== null;

  // While an action runs every button is unavailable but stays focusable
  // (aria-disabled, not disabled): a keyboard user keeps their place in the bar.
  function actionProps(onClick: () => void) {
    return { "aria-disabled": isBusy, onClick: isBusy ? undefined : onClick };
  }

  // The running action's button says what is happening ("Yayınlanıyor…").
  function label(action: ActionName, idle: string, busy: string) {
    return pending === action ? busy : idle;
  }

  const savedAt = formatUpdatedAt(state.updatedAt, currentTime);

  return (
    <div className={styles.bar}>
      <div className={styles.info}>
        <nav aria-label={t("breadcrumb")} className={styles.breadcrumb}>
          <a
            href={section.href}
            onClick={(event) => {
              event.preventDefault();
              navigate(section.href);
            }}
          >
            {section.label}
          </a>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{title}</span>
        </nav>
        <div className={styles.meta}>
          <StatusBadge kind={getStatusKind(state)} />
          <span>{state.updatedBy ? `${state.updatedBy.name} · ${savedAt}` : savedAt}</span>
          {isDirty && <span className={styles.unsaved}>{t("unsaved")}</span>}
          <span role="status" className={styles.done}>
            {lastDone && t(`done.${lastDone}`)}
          </span>
        </div>
      </div>
      <div className={styles.actions}>
        <button type="button" className={styles.textButton} {...actionProps(props.onPreview)}>
          {label("preview", t("preview"), t("previewing"))}
        </button>
        {canDiscard && (
          <button type="button" className={styles.textButton} {...actionProps(props.onDiscard)}>
            {label("discard", t("discard"), t("discarding"))}
          </button>
        )}
        {canUnpublish && (
          <button type="button" className={styles.textButton} {...actionProps(props.onUnpublish)}>
            {label("unpublish", t("unpublish"), t("unpublishing"))}
          </button>
        )}
        <button
          type="button"
          className={`${styles.textButton} ${styles.danger}`}
          {...actionProps(props.onDelete)}
        >
          {label("remove", t("delete"), t("deleting"))}
        </button>
        <Button variant="ghost" size="small" {...actionProps(props.onSave)}>
          {label("save", t("save"), t("saving"))}
        </Button>
        <Button size="small" {...actionProps(props.onPublish)}>
          {label("publish", t("publish"), t("publishing"))}
        </Button>
      </div>
    </div>
  );
}
