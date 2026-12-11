"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import type { AppLocale } from "@/lib/i18n/routing";

import { getDisplayTitle } from "../display";
import { updateTranslation } from "../projectForm";
import type { AdminProject, ProjectDraftContent, ProjectTextField } from "../types";
import { getPanelId, getTabId, LanguageTabs } from "./LanguageTabs";
import styles from "./ProjectEditor.module.css";
import { ProjectGeneralFields } from "./ProjectGeneralFields";
import { ProjectTranslationFields } from "./ProjectTranslationFields";

const NO_INVALID_LOCALES: Record<AppLocale, boolean> = { tr: false, en: false };

// The project form (Decision 4, A): the "Genel" panel on top, then the
// Turkish / English tabs with the texts of the selected language.
// The whole form is one value (content); every field returns a changed copy.
export function ProjectEditor({ project }: { project: AdminProject }) {
  const t = useTranslations("admin");
  const [content, setContent] = useState<ProjectDraftContent>(project.content);
  const [locale, setLocale] = useState<AppLocale>("tr");

  function changeGeneral(changes: Partial<ProjectDraftContent>) {
    setContent((current) => ({ ...current, ...changes }));
  }

  function changeText(field: ProjectTextField, value: string) {
    setContent((current) => updateTranslation(current, locale, field, value));
  }

  const titles = { tr: content.translations.tr.title, en: content.translations.en.title };

  return (
    <div className={styles.editor}>
      <h1 className={styles.title}>{getDisplayTitle(titles, t("projects.untitled"))}</h1>
      <ProjectGeneralFields content={content} onChange={changeGeneral} />
      <section className={styles.texts} aria-label={t("form.texts")}>
        <LanguageTabs active={locale} onChange={setLocale} invalid={NO_INVALID_LOCALES} />
        <div role="tabpanel" id={getPanelId(locale)} aria-labelledby={getTabId(locale)}>
          <ProjectTranslationFields
            key={locale}
            locale={locale}
            translation={content.translations[locale]}
            onChange={changeText}
          />
        </div>
      </section>
    </div>
  );
}
