"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";

import type { AppLocale } from "@/lib/i18n/routing";

import { getDisplayTitle } from "../display";
import { fieldError } from "../formErrors";
import { updateTranslation } from "../projectForm";
import type { AdminProject, ProjectDraftContent, ProjectTextField } from "../types";
import { PROJECTS_PATH, useProjectActions } from "../useProjectActions";
import { DraftEditorFrame } from "./DraftEditorFrame";
import { ProjectGeneralFields } from "./ProjectGeneralFields";
import { ProjectTranslationFields } from "./ProjectTranslationFields";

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

// The project form (Decision 4, A): the shared frame (action bar, tabs,
// dialogs) filled with the project's "Genel" panel and texts.
// State and requests live in useProjectActions; this component lays them out.
function ProjectForm({ project, now }: ProjectEditorProps) {
  const t = useTranslations("admin");
  const tErrors = useTranslations("admin.errors");
  const actions = useProjectActions(project);
  const { content, setContent, errors } = actions;
  const [locale, setLocale] = useState<AppLocale>("tr");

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

  const titles = { tr: content.translations.tr.title, en: content.translations.en.title };
  const title = getDisplayTitle(titles, t("projects.untitled"));

  return (
    <DraftEditorFrame
      actions={actions}
      section={{ label: t("actions.projects"), href: PROJECTS_PATH }}
      editorPath={`${PROJECTS_PATH}/${project.id}`}
      title={title}
      now={now}
      deleteDialog="delete"
      locale={locale}
      onLocaleChange={setLocale}
      general={
        <ProjectGeneralFields content={content} onChange={changeGeneral} errorFor={errorFor} />
      }
    >
      <ProjectTranslationFields
        key={locale}
        locale={locale}
        translation={content.translations[locale]}
        onChange={changeText}
        errorFor={errorFor}
      />
    </DraftEditorFrame>
  );
}
