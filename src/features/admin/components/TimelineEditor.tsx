"use client";

import { useTranslations } from "next-intl";

import { emptyTimelineEntry, removeAt, replaceAt } from "../profileForm";
import { PROFILE_LIMITS, type ProfileTimelineEntry } from "../types";
import styles from "./MetricsEditor.module.css";
import { TimelineEntryFields } from "./TimelineEntryFields";

type TimelineEditorProps = {
  entries: ProfileTimelineEntry[];
  onChange: (entries: ProfileTimelineEntry[]) => void;
  errorFor: (path: string) => string | undefined;
};

// Work, education, competitions and certificates. No order to set: the site
// sorts them by year. A new entry opens at the top.
export function TimelineEditor({ entries, onChange, errorFor }: TimelineEditorProps) {
  const t = useTranslations("admin.profile");

  return (
    <div className={styles.editor}>
      <div>
        <button
          type="button"
          className={styles.addButton}
          disabled={entries.length >= PROFILE_LIMITS.timeline}
          onClick={() => onChange([emptyTimelineEntry(), ...entries])}
        >
          {t("addEntry")}
        </button>
      </div>
      {entries.map((entry, index) => (
        <fieldset key={index} className={styles.row}>
          <legend className={styles.legend}>
            {entry.title.tr || t("entry", { number: index + 1 })}
          </legend>
          <TimelineEntryFields
            entry={entry}
            path={`timeline.${index}`}
            onChange={(changes) => onChange(replaceAt(entries, index, changes))}
            errorFor={errorFor}
          />
          <div className={styles.rowActions}>
            <button
              type="button"
              className={`${styles.textButton} ${styles.danger}`}
              onClick={() => onChange(removeAt(entries, index))}
            >
              {t("removeEntry")}
            </button>
          </div>
        </fieldset>
      ))}
    </div>
  );
}
