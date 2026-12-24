"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/Button";
import type { AppLocale } from "@/lib/i18n/routing";

import { fieldError } from "../formErrors";
import { updateProfileTranslation } from "../profileForm";
import type { AdminProfile, AdminProfileContent } from "../types";
import { useUnsavedChanges } from "../UnsavedChanges";
import { useProfileForm } from "../useProfileForm";
import barStyles from "./ActionBar.module.css";
import { ConflictDialog } from "./ConflictDialog";
import styles from "./DraftEditorFrame.module.css";
import { getPanelId, getTabId, LanguageTabs } from "./LanguageTabs";
import { ProfileGeneralFields } from "./ProfileGeneralFields";
import { ProfileTranslationFields } from "./ProfileTranslationFields";
import { SessionExpiredNotice } from "./SessionExpiredNotice";

type ProfileEditorProps = {
  profile: AdminProfile;
};

// A new visit starts the form again from the saved profile (same rule as ProjectEditor).
export function ProfileEditor(props: ProfileEditorProps) {
  const { bfcacheId } = useRouter();
  return <ProfileForm key={bfcacheId} {...props} />;
}

// The "Hakkımda" form: general fields, then the texts of each language.
function ProfileForm({ profile }: ProfileEditorProps) {
  const t = useTranslations("admin");
  const form = useProfileForm(profile);
  const { content, setContent, errors } = form;
  const [locale, setLocale] = useState<AppLocale>("tr");

  useUnsavedChanges(form.isDirty);

  function changeGeneral(changes: Partial<AdminProfileContent>) {
    setContent((current) => ({ ...current, ...changes }));
  }

  function errorFor(path: string): string | undefined {
    const key = fieldError(errors, path);
    if (!key) return undefined;
    return key === "required" ? t("profile.required") : t(`errors.${key}`);
  }

  return (
    <div className={styles.editor}>
      <div className={barStyles.bar}>
        <div className={barStyles.info}>
          <h1 className={styles.title}>{t("profile.title")}</h1>
          <div className={barStyles.meta}>
            <span>{t("profile.liveHint")}</span>
            {form.isDirty && <span className={barStyles.unsaved}>{t("actions.unsaved")}</span>}
            <span role="status" className={barStyles.done}>
              {form.isDone && !form.isDirty && t("profile.saved")}
            </span>
          </div>
        </div>
        <Button
          size="small"
          aria-disabled={form.isSaving}
          onClick={form.isSaving ? undefined : form.save}
        >
          {form.isSaving ? t("actions.saving") : t("actions.save")}
        </Button>
      </div>
      {form.sessionExpired && <SessionExpiredNotice returnPath="/admin/profile" />}
      {errors.message && (
        <p role="alert" className={styles.message}>
          {errors.message === "notReady" ? t("profile.notReady") : t("errors.messages.generic")}
        </p>
      )}
      <ProfileGeneralFields content={content} onChange={changeGeneral} errorFor={errorFor} />
      <section className={styles.texts} aria-label={t("form.texts")}>
        <LanguageTabs active={locale} onChange={setLocale} invalid={errors.invalidLocales} />
        <div role="tabpanel" id={getPanelId(locale)} aria-labelledby={getTabId(locale)}>
          <ProfileTranslationFields
            key={locale}
            locale={locale}
            translation={content.translations[locale]}
            onChange={(changes) =>
              setContent((current) => updateProfileTranslation(current, locale, changes))
            }
          />
        </div>
      </section>
      <ConflictDialog
        open={form.conflict}
        onReload={form.reloadLatest}
        onClose={form.closeConflict}
      />
    </div>
  );
}
