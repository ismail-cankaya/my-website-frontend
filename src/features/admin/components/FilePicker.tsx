"use client";

import { useTranslations } from "next-intl";
import { useId, type ChangeEvent } from "react";

import type { MediaItem } from "../types";
import { useFileUpload } from "../useFileUpload";
import styles from "./FilePicker.module.css";

type FilePickerProps = {
  // The button's text, already translated: "Görsel yükle".
  label: string;
  accept: readonly string[];
  onUploaded: (item: MediaItem) => void;
};

// A button that opens the computer's file window and uploads the chosen file.
// The real <input type="file"> is hidden from sight only: the keyboard and
// screen readers still reach it.
export function FilePicker({ label, accept, onUploaded }: FilePickerProps) {
  const t = useTranslations("admin.upload");
  const id = useId();
  const { upload, isUploading, error } = useFileUpload(onUploaded);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    // Emptied, so choosing the same file again is a change too.
    event.target.value = "";
    if (file) void upload(file);
  }

  return (
    <div className={styles.picker}>
      <input
        id={id}
        type="file"
        className={`visually-hidden ${styles.input}`}
        accept={accept.join(",")}
        disabled={isUploading}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={handleChange}
      />
      <label htmlFor={id} className={styles.button}>
        {isUploading ? t("uploading") : label}
      </label>
      {error && (
        <p id={`${id}-error`} role="alert" className={styles.error}>
          {t(`errors.${error}`)}
        </p>
      )}
    </div>
  );
}
