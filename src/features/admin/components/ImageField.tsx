"use client";

import { useTranslations } from "next-intl";
import { useId } from "react";

import { MediaImage } from "@/components/ui/MediaImage";

import { IMAGE_TYPES, type ContentImage, type MediaItem } from "../types";
import { FilePicker } from "./FilePicker";
import styles from "./ImageField.module.css";

type ImageFieldProps = {
  // Already translated: "Görsel", "Kapak görseli".
  label: string;
  hint?: string;
  value: ContentImage | null;
  onChange: (image: ContentImage | null) => void;
};

// Uploads a picture and shows the chosen one. Removing it only takes it out
// of this content; the file itself stays on the server.
export function ImageField({ label, hint, value, onChange }: ImageFieldProps) {
  const t = useTranslations("admin.upload");
  const labelId = useId();

  function handleUploaded({ id, width, height }: MediaItem) {
    if (width !== null && height !== null) onChange({ id, width, height });
  }

  return (
    <div role="group" aria-labelledby={labelId} className={styles.field}>
      <p id={labelId} className={styles.label}>
        {label}
      </p>
      {value && <MediaImage image={value} alt={t("current")} className={styles.preview} />}
      <div className={styles.actions}>
        <FilePicker
          label={value ? t("replaceImage") : t("chooseImage")}
          accept={IMAGE_TYPES}
          onUploaded={handleUploaded}
        />
        {value && (
          <button type="button" className={styles.remove} onClick={() => onChange(null)}>
            {t("removeImage")}
          </button>
        )}
      </div>
      {hint && <p className={styles.hint}>{hint}</p>}
    </div>
  );
}
