"use client";

import { useTranslations } from "next-intl";
import { useId } from "react";

import { TextField } from "@/components/ui/TextField";
import { LOCALES, type AppLocale } from "@/lib/i18n/routing";

import { PROFILE_LIMITS, TIMELINE_KINDS, type ProfileTimelineEntry } from "../types";
import styles from "./MetricsEditor.module.css";
import { NumberField } from "./NumberField";

type TextName = "title" | "place" | "description";

type TimelineEntryFieldsProps = {
  entry: ProfileTimelineEntry;
  // Where the entry is in the form: "timeline.0".
  path: string;
  onChange: (changes: Partial<ProfileTimelineEntry>) => void;
  errorFor: (path: string) => string | undefined;
};

// The fields of one timeline entry; its texts side by side in both languages.
export function TimelineEntryFields({ entry, path, onChange, errorFor }: TimelineEntryFieldsProps) {
  const t = useTranslations("admin.profile");
  const kindId = useId();

  function textProps(name: TextName, locale: AppLocale) {
    return {
      label: t(`entryFields.${name}.${locale}`),
      value: entry[name][locale],
      maxLength: PROFILE_LIMITS[name],
      error: errorFor(`${path}.${name}.${locale}`),
    };
  }

  function changeText(name: TextName, locale: AppLocale, text: string) {
    onChange({ [name]: { ...entry[name], [locale]: text } });
  }

  return (
    <>
      <div className={styles.numbers}>
        <div className={styles.selectField}>
          <label htmlFor={kindId}>{t("entryFields.kind")}</label>
          <select
            id={kindId}
            className={styles.select}
            value={entry.kind}
            onChange={(event) => {
              const kind = TIMELINE_KINDS.find((name) => name === event.target.value);
              if (kind) onChange({ kind });
            }}
          >
            {TIMELINE_KINDS.map((kind) => (
              <option key={kind} value={kind}>
                {t(`kinds.${kind}`)}
              </option>
            ))}
          </select>
        </div>
        <NumberField
          label={t("entryFields.startYear")}
          value={entry.startYear}
          onChange={(startYear) => onChange({ startYear })}
          error={errorFor(`${path}.startYear`)}
        />
        <NumberField
          label={t("entryFields.endYear")}
          hint={t("entryFields.endYearHint")}
          value={entry.endYear}
          onChange={(endYear) => onChange({ endYear })}
          error={errorFor(`${path}.endYear`)}
        />
      </div>
      {(["title", "place"] as const).map((name) => (
        <div key={name} className={styles.labels}>
          {LOCALES.map((locale) => (
            <TextField
              key={locale}
              {...textProps(name, locale)}
              onChange={(event) => changeText(name, locale, event.target.value)}
            />
          ))}
        </div>
      ))}
      <div className={styles.labels}>
        {LOCALES.map((locale) => (
          <TextField
            key={locale}
            multiline
            rows={3}
            {...textProps("description", locale)}
            onChange={(event) => changeText("description", locale, event.target.value)}
          />
        ))}
      </div>
      <TextField
        type="url"
        inputMode="url"
        placeholder="https://"
        label={t("entryFields.url")}
        value={entry.url}
        maxLength={PROFILE_LIMITS.link}
        error={errorFor(`${path}.url`)}
        onChange={(event) => onChange({ url: event.target.value })}
      />
    </>
  );
}
