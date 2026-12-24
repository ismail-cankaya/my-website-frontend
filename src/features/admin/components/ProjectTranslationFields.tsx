"use client";

import { useTranslations } from "next-intl";

import { TextField } from "@/components/ui/TextField";
import type { AppLocale } from "@/lib/i18n/routing";

import { PROJECT_TEXT_LIMITS, type ProjectDraftTranslation, type ProjectTextField } from "../types";
import styles from "./ProjectTranslationFields.module.css";

// Order on the form, and which fields are long texts.
const FIELDS: { name: ProjectTextField; multiline?: boolean }[] = [
  { name: "title" },
  { name: "slug" },
  { name: "category" },
  { name: "headline" },
  { name: "summary", multiline: true },
  { name: "platform" },
  { name: "role" },
  { name: "problem", multiline: true },
  { name: "solution", multiline: true },
  { name: "result", multiline: true },
  { name: "imageAlt" },
];

type ProjectTranslationFieldsProps = {
  locale: AppLocale;
  translation: ProjectDraftTranslation;
  onChange: (field: ProjectTextField, value: string) => void;
  errorFor?: (path: string) => string | undefined;
};

// The texts of one language: title, address (slug), category, ... result.
export function ProjectTranslationFields({
  locale,
  translation,
  onChange,
  errorFor,
}: ProjectTranslationFieldsProps) {
  const t = useTranslations("admin.form");

  function getHint(name: ProjectTextField): string | undefined {
    if (name === "slug") return t("slugHint");
    return name === "imageAlt" ? t("imageAltHint") : undefined;
  }

  return (
    <div className={styles.fields} lang={locale}>
      {FIELDS.map(({ name, multiline }) => {
        const shared = {
          label: t(`fields.${name}`),
          value: translation[name],
          maxLength: PROJECT_TEXT_LIMITS[name],
          error: errorFor?.(`translations.${locale}.${name}`),
          hint: getHint(name),
        };

        return multiline ? (
          <TextField
            key={name}
            {...shared}
            multiline
            onChange={(event) => onChange(name, event.target.value)}
          />
        ) : (
          <TextField
            key={name}
            {...shared}
            onChange={(event) => onChange(name, event.target.value)}
          />
        );
      })}
    </div>
  );
}
