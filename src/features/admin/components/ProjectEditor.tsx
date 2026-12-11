"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";

import type { AppLocale } from "@/lib/i18n/routing";

import { getDisplayTitle } from "../display";
import { fieldError } from "../formErrors";
import { updateTranslation } from "../projectForm";
import type { AdminProject, ProjectDraftContent, ProjectTextField } from "../types";
import { useUnsavedChanges } from "../UnsavedChanges";
import { useProjectActions } from "../useProjectActions";
import { ActionBar } from "./ActionBar";
import { ConfirmDialog } from "./ConfirmDialog";
import { ConflictDialog } from "./ConflictDialog";
import { getPanelId, getTabId, LanguageTabs } from "./LanguageTabs";
import styles from "./ProjectEditor.module.css";
import { ProjectGeneralFields } from "./ProjectGeneralFields";
import { ProjectTranslationFields } from "./ProjectTranslationFields";
import { SessionExpiredNotice } from "./SessionExpiredNotice";

// Actions that ask "are you sure?" first.
type RiskyAction = "delete" | "unpublish" | "discard";

type ProjectEditorProps = {
  project: AdminProject;
  // The server's clock at render time, for "saved 2 hours ago".
  now: string;
};

// Next.js keeps visited pages and their state (React Activity). A new visit
// (a link, router.push) gets a new bfcacheId and the form starts again from the
// saved draft; Back / Forward keep the same id and restore what was typed.
export function ProjectEditor(props: ProjectEditorProps) {
  const { bfcacheId } = useRouter();
  return <ProjectForm key={bfcacheId} {...props} />;
}

// The project form (Decision 4, A): the action bar on top, the "Genel" panel,
// then the Turkish / English tabs with the texts of the selected language.
// State and requests live in useProjectActions; this component lays them out.
function ProjectForm({ project, now }: ProjectEditorProps) {
  const t = useTranslations("admin");
  const tErrors = useTranslations("admin.errors");
  const tDialogs = useTranslations("admin.dialogs");
  const actions = useProjectActions(project);
  const { content, setContent, errors } = actions;
  const [locale, setLocale] = useState<AppLocale>("tr");
  const [confirming, setConfirming] = useState<RiskyAction | null>(null);

  useUnsavedChanges(actions.isDirty);

  function changeGeneral(changes: Partial<ProjectDraftContent>) {
    setContent((current) => ({ ...current, ...changes }));
  }

  function changeText(field: ProjectTextField, value: string) {
    setContent((current) => updateTranslation(current, locale, field, value));
  }

  function errorFor(path: string): string | undefined {
    const key = fieldError(errors, path);
    return key ? tErrors(key) : undefined;
  }

  function confirm() {
    const action = confirming;
    setConfirming(null);
    if (action === "delete") void actions.remove();
    if (action === "unpublish") void actions.unpublish();
    if (action === "discard") void actions.discard();
  }

  const titles = { tr: content.translations.tr.title, en: content.translations.en.title };
  const title = getDisplayTitle(titles, t("projects.untitled"));

  return (
    <div className={styles.editor}>
      <ActionBar
        title={title}
        state={actions.saved}
        isDirty={actions.isDirty}
        pending={actions.pending}
        lastDone={actions.lastDone}
        now={now}
        onSave={() => void actions.save()}
        onPublish={() => void actions.publish()}
        onPreview={() => void actions.preview()}
        onDiscard={() => setConfirming("discard")}
        onUnpublish={() => setConfirming("unpublish")}
        onDelete={() => setConfirming("delete")}
      />
      {actions.sessionExpired && <SessionExpiredNotice projectId={project.id} />}
      {errors.message && (
        <p role="alert" className={styles.message}>
          {tErrors(`messages.${errors.message}`)}
        </p>
      )}
      <h1 className={styles.title}>{title}</h1>
      <ProjectGeneralFields content={content} onChange={changeGeneral} errorFor={errorFor} />
      <section className={styles.texts} aria-label={t("form.texts")}>
        <LanguageTabs active={locale} onChange={setLocale} invalid={errors.invalidLocales} />
        <div role="tabpanel" id={getPanelId(locale)} aria-labelledby={getTabId(locale)}>
          <ProjectTranslationFields
            key={locale}
            locale={locale}
            translation={content.translations[locale]}
            onChange={changeText}
            errorFor={errorFor}
          />
        </div>
      </section>
      <ConfirmDialog
        open={confirming !== null}
        title={confirming ? tDialogs(`${confirming}.title`) : ""}
        body={confirming ? tDialogs(`${confirming}.body`, { title }) : ""}
        confirmLabel={confirming ? tDialogs(`${confirming}.confirm`) : ""}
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
