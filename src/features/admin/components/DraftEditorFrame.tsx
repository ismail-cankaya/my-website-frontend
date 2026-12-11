"use client";

import { useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";

import type { AppLocale } from "@/lib/i18n/routing";

import type { FormErrors } from "../formErrors";
import type { DraftState } from "../types";
import type { ActionName } from "../useDraftActions";
import { useUnsavedChanges } from "../UnsavedChanges";
import { ActionBar, type EditorSection } from "./ActionBar";
import { ConfirmDialog } from "./ConfirmDialog";
import { ConflictDialog } from "./ConflictDialog";
import styles from "./DraftEditorFrame.module.css";
import { getPanelId, getTabId, LanguageTabs } from "./LanguageTabs";
import { SessionExpiredNotice } from "./SessionExpiredNotice";

// Actions that ask "are you sure?" first.
type RiskyAction = "delete" | "unpublish" | "discard";

// The part of useDraftActions the frame shows and calls.
export type FrameActions = {
  saved: DraftState;
  isDirty: boolean;
  pending: ActionName | null;
  lastDone: ActionName | null;
  errors: FormErrors;
  conflict: boolean;
  sessionExpired: boolean;
  save: () => Promise<unknown>;
  publish: () => Promise<unknown>;
  preview: () => Promise<unknown>;
  unpublish: () => Promise<unknown>;
  discard: () => Promise<unknown>;
  remove: () => Promise<unknown>;
  closeConflict: () => void;
  reloadLatest: () => void;
};

type DraftEditorFrameProps = {
  actions: FrameActions;
  section: EditorSection;
  // The form's own address: the sign-in link comes back here.
  editorPath: string;
  title: string;
  // The server's clock at render time, for "saved 2 hours ago".
  now: string;
  // The delete question names the kind of content ("Proje silinsin mi?").
  deleteDialog: "delete" | "deletePost";
  // The "Genel" panel: what is the same in both languages.
  general: ReactNode;
  locale: AppLocale;
  onLocaleChange: (locale: AppLocale) => void;
  // The texts of the selected language.
  children: ReactNode;
};

// What every draft form shares (Phase 6a, Decision 4 A; Phase 6b, Decision 4):
// the action bar on top, messages, the title, the "Genel" panel, the Turkish /
// English tabs with the selected language's texts, and the dialogs.
export function DraftEditorFrame(props: DraftEditorFrameProps) {
  const { actions, title, locale } = props;
  const { errors } = actions;
  const t = useTranslations("admin");
  const tErrors = useTranslations("admin.errors");
  const tDialogs = useTranslations("admin.dialogs");
  const [confirming, setConfirming] = useState<RiskyAction | null>(null);

  useUnsavedChanges(actions.isDirty);

  const dialogKey = confirming === "delete" ? props.deleteDialog : confirming;

  function confirm() {
    const action = confirming;
    setConfirming(null);
    if (action === "delete") void actions.remove();
    if (action === "unpublish") void actions.unpublish();
    if (action === "discard") void actions.discard();
  }

  return (
    <div className={styles.editor}>
      <ActionBar
        section={props.section}
        title={title}
        state={actions.saved}
        isDirty={actions.isDirty}
        pending={actions.pending}
        lastDone={actions.lastDone}
        now={props.now}
        onSave={() => void actions.save()}
        onPublish={() => void actions.publish()}
        onPreview={() => void actions.preview()}
        onDiscard={() => setConfirming("discard")}
        onUnpublish={() => setConfirming("unpublish")}
        onDelete={() => setConfirming("delete")}
      />
      {actions.sessionExpired && <SessionExpiredNotice returnPath={props.editorPath} />}
      {errors.message && (
        <p role="alert" className={styles.message}>
          {tErrors(`messages.${errors.message}`)}
        </p>
      )}
      <h1 className={styles.title}>{title}</h1>
      {props.general}
      <section className={styles.texts} aria-label={t("form.texts")}>
        <LanguageTabs
          active={locale}
          onChange={props.onLocaleChange}
          invalid={errors.invalidLocales}
        />
        <div role="tabpanel" id={getPanelId(locale)} aria-labelledby={getTabId(locale)}>
          {props.children}
        </div>
      </section>
      <ConfirmDialog
        open={dialogKey !== null}
        title={dialogKey ? tDialogs(`${dialogKey}.title`) : ""}
        body={dialogKey ? tDialogs(`${dialogKey}.body`, { title }) : ""}
        confirmLabel={dialogKey ? tDialogs(`${dialogKey}.confirm`) : ""}
        tone={confirming === "unpublish" ? "default" : "danger"}
        onConfirm={confirm}
        onCancel={() => setConfirming(null)}
      />
      <ConflictDialog
        open={actions.conflict}
        onReload={actions.reloadLatest}
        onClose={actions.closeConflict}
      />
    </div>
  );
}
