"use client";

import { useTranslations } from "next-intl";

import { TextField } from "@/components/ui/TextField";
import type { AppLocale } from "@/lib/i18n/routing";

import { PostBodyEditor } from "../editor/PostBodyEditor";
import {
  POST_LIMITS,
  POST_TEXT_LIMITS,
  type PostDraftTranslation,
  type PostTextField,
} from "../types";
import styles from "./PostTranslationFields.module.css";
import { TagListInput } from "./TagListInput";

const TEXT_FIELDS: PostTextField[] = ["title", "slug", "excerpt", "author", "imageAlt"];

type PostTranslationFieldsProps = {
  locale: AppLocale;
  translation: PostDraftTranslation;
  onChange: (changes: Partial<PostDraftTranslation>) => void;
  errorFor?: (path: string) => string | undefined;
};

function hintKey(field: PostTextField) {
  if (field === "slug") return "slugHint";
  if (field === "excerpt") return "excerptHint";
  if (field === "imageAlt") return "imageAltHint";
  return null;
}

// The texts of one language: title, address (slug), excerpt, author, tags and the body.
export function PostTranslationFields({
  locale,
  translation,
  onChange,
  errorFor,
}: PostTranslationFieldsProps) {
  const t = useTranslations("admin.form");
  const pathOf = (field: string) => `translations.${locale}.${field}`;

  return (
    <div className={styles.fields} lang={locale}>
      {TEXT_FIELDS.map((field) => {
        const hint = hintKey(field);
        const shared = {
          label: t(`postFields.${field}`),
          value: translation[field],
          maxLength: POST_TEXT_LIMITS[field],
          error: errorFor?.(pathOf(field)),
          hint: hint ? t(hint) : undefined,
        };

        return field === "excerpt" ? (
          <TextField
            key={field}
            {...shared}
            multiline
            rows={3}
            onChange={(event) => onChange({ [field]: event.target.value })}
          />
        ) : (
          <TextField
            key={field}
            {...shared}
            onChange={(event) => onChange({ [field]: event.target.value })}
          />
        );
      })}
      <TagListInput
        label={t("postFields.tags")}
        value={translation.tags}
        onChange={(tags) => onChange({ tags })}
        max={POST_LIMITS.tags}
        maxLength={POST_LIMITS.tag}
        hint={t("tagsHint")}
        fullHint={t("tagsFull")}
        removeLabel={(name) => t("removeTag", { name })}
        error={errorFor?.(pathOf("tags"))}
      />
      <PostBodyEditor
        label={t("postFields.body")}
        locale={locale}
        value={translation.body}
        onChange={(body) => onChange({ body })}
        error={errorFor?.(pathOf("body"))}
      />
    </div>
  );
}
