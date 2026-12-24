"use client";

import { useTranslations } from "next-intl";
import { useId } from "react";

import { TextField } from "@/components/ui/TextField";
import type { AppLocale } from "@/lib/i18n/routing";
import { getDocumentUrl } from "@/lib/media";

import { DOCUMENT_TYPE, PROFILE_LIMITS, type AdminProfileContent } from "../types";
import { FilePicker } from "./FilePicker";
import imageStyles from "./ImageField.module.css";
import styles from "./ProjectTranslationFields.module.css";

type ProfileTranslation = AdminProfileContent["translations"]["tr"];

const SHORT_FIELDS = ["headline", "location"] as const;

type ProfileTranslationFieldsProps = {
  locale: AppLocale;
  translation: ProfileTranslation;
  onChange: (changes: Partial<ProfileTranslation>) => void;
};

// The profile's texts in one language, and that language's CV (a PDF).
export function ProfileTranslationFields({
  locale,
  translation,
  onChange,
}: ProfileTranslationFieldsProps) {
  const t = useTranslations("admin.profile");
  const cvLabelId = useId();

  return (
    <div className={styles.fields} lang={locale}>
      {SHORT_FIELDS.map((name) => (
        <TextField
          key={name}
          label={t(`fields.${name}`)}
          hint={t(`hints.${name}`)}
          value={translation[name]}
          maxLength={PROFILE_LIMITS[name]}
          onChange={(event) => onChange({ [name]: event.target.value })}
        />
      ))}
      <TextField
        multiline
        rows={8}
        label={t("fields.bio")}
        hint={t("hints.bio")}
        value={translation.bio}
        maxLength={PROFILE_LIMITS.bio}
        onChange={(event) => onChange({ bio: event.target.value })}
      />
      <TextField
        label={t("fields.photoAlt")}
        value={translation.photoAlt}
        maxLength={PROFILE_LIMITS.photoAlt}
        onChange={(event) => onChange({ photoAlt: event.target.value })}
      />
      <div role="group" aria-labelledby={cvLabelId} className={imageStyles.field}>
        <p id={cvLabelId} className={imageStyles.label}>
          {t("cv")}
        </p>
        <div className={imageStyles.actions}>
          <FilePicker
            label={translation.cv ? t("replaceCv") : t("chooseCv")}
            accept={[DOCUMENT_TYPE]}
            onUploaded={(item) => onChange({ cv: item.id })}
          />
          {translation.cv && (
            <>
              <a href={getDocumentUrl(translation.cv)} target="_blank" rel="noopener">
                {t("openCv")}
              </a>
              <button
                type="button"
                className={imageStyles.remove}
                onClick={() => onChange({ cv: null })}
              >
                {t("removeCv")}
              </button>
            </>
          )}
        </div>
        <p className={imageStyles.hint}>{t("cvHint")}</p>
      </div>
    </div>
  );
}
